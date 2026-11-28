import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import fs from 'node:fs/promises'
import { getMedicationCategory, medicationCategoryFields, groupMedicationsByCategory } from '../../src/lib/medicationCategory.js'
const require = createRequire(path.join(process.env.YFIT_TEST_DEPS || '/home/ubuntu/.manus/yfit-medication/test-deps', 'package.json'))
const { PGlite } = require('@electric-sql/pglite')
const sql = await fs.readFile(new URL('../../database/add_medication_category.sql', import.meta.url), 'utf8')

test('explicit category wins; legacy NULL/false remains medication and true remains supplement', () => {
  for (const value of [null, undefined, false]) assert.equal(getMedicationCategory({ is_supplement: value }), 'medication')
  assert.equal(getMedicationCategory({ is_supplement: true }), 'supplement')
  for (const category of ['medication', 'supplement', 'peptide']) {
    assert.equal(getMedicationCategory({ category, is_supplement: category !== 'supplement' }), category)
    assert.deepEqual(medicationCategoryFields(category), { category, is_supplement: category === 'supplement' })
  }
  assert.equal(getMedicationCategory({ category: 'unknown', is_supplement: true }), 'supplement')
  for (const value of ['unknown', '', null]) assert.throws(() => medicationCategoryFields(value), /valid medication category/)
})

test('all rows grouped once with no hidden NULL or duplicated peptide', () => {
  const items = [{ id: 1, is_supplement: null }, { id: 2, is_supplement: true }, { id: 3, category: 'peptide', is_supplement: false }]
  const before = JSON.stringify(items)
  assert.deepEqual(groupMedicationsByCategory(items), { medication: [items[0]], supplement: [items[1]], peptide: [items[2]] })
  assert.equal(JSON.stringify(items), before)
})

test('category migration twice preserves old boolean/NULL, fields, 20 ingredients, weekdays and taken history', async () => {
  const db = new PGlite()
  try {
    await db.exec(`CREATE TABLE user_medications(id integer primary key, is_supplement boolean, dosage text, frequency text, scheduled_weekdays smallint[], combination_ingredients jsonb);
      CREATE TABLE medication_logs(id integer primary key, user_medication_id integer, status text, actual_time timestamptz);
      INSERT INTO user_medications VALUES(1,false,'literal directions','Twice weekly',ARRAY[1,4]::smallint[],NULL),(2,true,'supp strength','Once daily',NULL,NULL),(3,NULL,'old NULL dose','Once daily',NULL,NULL);
      INSERT INTO medication_logs VALUES(1,1,'taken','2026-11-13T13:00:00Z');`)
    const ingredients = Array.from({ length: 20 }, (_, i) => ({ name: `Fictional ingredient ${i}`, dosage: `Literal label ${i}`, medication_id: null }))
    await db.query('UPDATE user_medications SET combination_ingredients=$1::jsonb WHERE id=1', [JSON.stringify(ingredients)])
    const before = (await db.query('SELECT * FROM user_medications ORDER BY id')).rows
    const logs = (await db.query('SELECT * FROM medication_logs')).rows
    await db.exec(sql); await db.exec(sql)
    const after = (await db.query('SELECT * FROM user_medications ORDER BY id')).rows
    assert.deepEqual(after.map(({category, ...rest}) => rest), before)
    assert.ok(after.every(row => row.category === null))
    assert.deepEqual((await db.query('SELECT * FROM medication_logs')).rows, logs)
    assert.equal((await db.query("SELECT column_default FROM information_schema.columns WHERE table_name='user_medications' AND column_name='category'")).rows[0].column_default, null)
    for (const category of ['medication', 'supplement', 'peptide', null]) {
      await db.query('UPDATE user_medications SET category=$1 WHERE id=1', [category])
      assert.equal((await db.query('SELECT category FROM user_medications WHERE id=1')).rows[0].category, category)
    }
    for (const category of ['', 'Peptide', 'unknown']) await assert.rejects(db.query('UPDATE user_medications SET category=$1 WHERE id=1', [category]), /check constraint/)
    await db.exec("UPDATE user_medications SET category='peptide', is_supplement=false WHERE id=1")
    assert.equal(getMedicationCategory((await db.query('SELECT * FROM user_medications WHERE id=1')).rows[0]), 'peptide')
  } finally { await db.close() }
})

test('migration refuses incompatible preexisting category types without coercion', async () => {
  const db = new PGlite()
  try {
    await db.exec('CREATE TABLE user_medications(id integer, category integer); INSERT INTO user_medications VALUES(1,7)')
    await assert.rejects(db.exec(sql), /incompatible type/)
    await db.exec('ROLLBACK')
    assert.deepEqual((await db.query('SELECT * FROM user_medications')).rows, [{ id: 1, category: 7 }])
  } finally { await db.close() }
})
