import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import React, { useState } from 'react'
import { act, Simulate } from 'react-dom/test-utils'
import { createRoot } from 'react-dom/client'
import i18next from 'i18next'
import { I18nextProvider } from 'react-i18next'
import resources from '../../src/lib/i18nResources.js'
const require = createRequire(path.join(process.env.YFIT_TEST_DEPS || '/home/ubuntu/.manus/yfit-medication/test-deps', 'package.json'))
const { JSDOM } = require('jsdom')
const rootPath = path.resolve(new URL('../..', import.meta.url).pathname)
const tempPath = path.join(rootPath, 'node_modules/.cache/yfit-medication-category-tests')
await fs.mkdir(tempPath, { recursive: true })
await build({
  stdin: { contents: `export { default as Picker } from './src/components/MedicationCategoryPicker.jsx'; export { default as Search } from './src/components/MedicationSearch.jsx'; export { default as List } from './src/components/MedicationList.jsx';`, resolveDir: rootPath },
  bundle: true, platform: 'node', format: 'esm', jsx: 'automatic', packages: 'external', outfile: path.join(tempPath, 'category-ui.mjs'),
  plugins: [{ name: 'fictional-db-only', setup(builder) {
    builder.onResolve({ filter: /(?:lib\/supabase)$/ }, () => ({ path: 'fixture', namespace: 'fixture' }))
    builder.onLoad({ filter: /.*/, namespace: 'fixture' }, () => ({ contents: 'export const supabase={from:(...args)=>globalThis.__categoryFixture.from(...args)};', loader: 'js' }))
  }}]
})
const { Picker, Search, List } = await import(pathToFileURL(path.join(tempPath, 'category-ui.mjs')))
const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: 'https://fictional-test.invalid/' })
globalThis.window = dom.window; globalThis.document = dom.window.document
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true })
globalThis.IS_REACT_ACT_ENVIRONMENT = true
globalThis.fetch = () => { throw new Error('Network forbidden') }
const alerts = []; globalThis.alert = message => alerts.push(message)
await i18next.init({ lng: 'en', fallbackLng: 'en', resources, interpolation: { escapeValue: false } })
const user = { id: 'fictional-category-user' }
let root
const mount = async component => { root = createRoot(document.getElementById('root')); await act(async () => { root.render(React.createElement(I18nextProvider, { i18n: i18next }, component)); await new Promise(r => setTimeout(r, 20)) }) }
const unmount = async () => { if (root) { await act(async () => root.unmount()); root = null } }
test.afterEach(unmount)
const click = async element => { assert.ok(element); await act(async () => element.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }))) }
const change = async (element, value) => { assert.ok(element); await act(async () => Simulate.change(element, { target: { value } })) }
const button = text => [...document.querySelectorAll('button')].reverse().find(b => b.textContent === text)
const catalog = { id: '00000000-0000-0000-0000-000000000001', name: 'Fictional catalog item' }
function fixture(rows = [], failWrite = false) {
  const state = { rows: structuredClone(rows), writes: [], reads: [] }
  globalThis.__categoryFixture = { from(table) {
    const q = { filters: [], op: 'read', select(){return this}, eq(...args){this.filters.push(args);return this}, order(){return this}, or(){return this}, limit(){return this},
      insert(payload){this.op='insert';this.payload=payload;return this}, update(payload){this.op='update';this.payload=payload;return this},
      then(resolve,reject){
        if(this.op !== 'read') {
          if(failWrite) return Promise.resolve({ data:null,error:new Error('Fictional write failure') }).then(resolve,reject)
          state.writes.push({table,op:this.op,payload:this.payload,filters:this.filters})
          if(this.op==='insert') state.rows.push({...this.payload,id:`fictional-saved-${state.rows.length}`,medication:this.payload.medication_id ? catalog : null})
          else Object.assign(state.rows.find(r=>r.id===this.filters.find(([k])=>k==='id')?.[1]), this.payload)
        } else state.reads.push({table,filters:this.filters})
        const data=table==='user_medications'?state.rows:table==='medications'?[catalog]:[]
        return Promise.resolve({data,error:null}).then(resolve,reject)
      }
    }; return q
  }}
  return state
}
function Harness(){const [value,setValue]=useState('medication');return React.createElement(Picker,{value,onChange:setValue})}

test('three labeled check-style radio choices always select exactly one category', async () => {
  await mount(React.createElement(Harness))
  assert.equal(document.querySelectorAll('input[type=radio]').length,3)
  for(const category of ['peptide','supplement','medication']) {
    await click(document.querySelector(`input[value=${category}]`))
    assert.equal(document.querySelectorAll('input:checked').length,1)
    assert.equal(document.querySelector('input:checked').value,category)
  }
  assert.match(document.body.textContent,/Medication.*Supplement\/Vitamin.*Peptide/)
  await unmount()
})

test('custom peptide save/readback and edit to supplement retain weekly schedule/directions/route', async () => {
  const state=fixture()
  await mount(React.createElement(Search,{user}))
  await click(button('Add Custom Medication'))
  await change(document.querySelector('input[placeholder="Brand or generic name"]'),'Fictional peptide entry')
  await change(document.querySelector('input[placeholder="e.g., 10mg, 500mg"]'),'Literal prescribed directions')
  await change(document.querySelector('select'), 'Twice weekly')
  await click(document.querySelector('input[value="1"]')); await click(document.querySelector('input[value="4"]'))
  await click(document.querySelector('input[value=peptide]'))
  await click(button('Add Custom Medication'))
  assert.equal(state.writes.length,1)
  const saved=state.rows[0]
  assert.equal(saved.category,'peptide');assert.equal(saved.is_supplement,false)
  assert.deepEqual(saved.scheduled_weekdays,[1,4]);assert.equal(saved.dosage,'Literal prescribed directions');assert.equal(saved.route,'Oral')
  await unmount()
  await mount(React.createElement(List,{user}))
  assert.match(document.body.textContent,/Current Peptides \(1\)/)
  assert.doesNotMatch(document.body.textContent,/Current Medications|No Medications/)
  assert.equal((document.body.textContent.match(/Fictional peptide entry/g)||[]).length,1)
  await click(document.querySelector('button[title=Edit]'))
  assert.equal(document.querySelector('input[value=peptide]').checked,true)
  await click(document.querySelector('input[value=supplement]'))
  await click(button('Save'))
  assert.equal(state.rows[0].category,'supplement');assert.equal(state.rows[0].is_supplement,true)
  assert.deepEqual(state.rows[0].scheduled_weekdays,[1,4]);assert.equal(state.rows[0].dosage,saved.dosage)
  assert.match(document.body.textContent,/Supplements.*Vitamins/);assert.doesNotMatch(document.body.textContent,/Current Peptides/)
  assert.ok(state.writes[1].filters.some(([k,v])=>k==='user_id'&&v===user.id))
  await unmount()
})

test('catalog path also saves peptide with selected catalog ID and resets category', async () => {
  const state=fixture()
  await mount(React.createElement(Search,{user}))
  await change(document.querySelector('input[type=text]'),'Fictional')
  await click([...document.querySelectorAll('button')].find(b=>b.textContent.includes(catalog.name)))
  await click(document.querySelector('input[value=peptide]'))
  await change(document.querySelector('input[placeholder="e.g., 10mg, 500mg"]'),'Literal catalog directions')
  await change(document.querySelector('select'),'Once daily')
  await click(button('Add Medication'))
  assert.equal(state.rows[0].category,'peptide');assert.equal(state.rows[0].medication_id,catalog.id)
  assert.equal(state.rows[0].is_supplement,false);assert.equal(state.rows[0].scheduled_weekdays,null)
  await change(document.querySelector('input[type=text]'),'Fictional')
  await click([...document.querySelectorAll('button')].find(b=>b.textContent.includes(catalog.name)))
  assert.equal(document.querySelector('input[value=medication]').checked,true)
  await unmount()
})

test('legacy NULL, medication, supplement and peptide list groups each entry once', async () => {
  fixture([{id:'legacy',custom_name:'Fictional NULL entry',is_supplement:null},{id:'supp',custom_name:'Fictional old supplement',is_supplement:true},{id:'pep',custom_name:'Fictional peptide',category:'peptide',is_supplement:false}])
  await mount(React.createElement(List,{user}))
  for(const name of ['Fictional NULL entry','Fictional old supplement','Fictional peptide']) assert.equal((document.body.textContent.match(new RegExp(name,'g'))||[]).length,1)
  assert.match(document.body.textContent,/Current Peptides/)
  await unmount()
})

test('category switch invalidates previous ingredient check; failed category save is not reported as success', async () => {
  fixture([],true)
  await mount(React.createElement(Search,{user}))
  await click(button('Add Custom Medication'))
  await change(document.querySelector('input[placeholder="Brand or generic name"]'),'Fictional unmatched peptide')
  await change(document.querySelector('input[placeholder="e.g., 10mg, 500mg"]'),'Literal directions')
  await change(document.querySelector('select'),'Once daily')
  await click(button('Check ingredients against my medications'))
  assert.match(document.body.textContent,/Coverage is limited/)
  await click(document.querySelector('input[value=peptide]'))
  assert.doesNotMatch(document.body.textContent,/Coverage is limited:/)
  assert.match(document.body.textContent,/Check again/)
  await click(button('Add Custom Medication'))
  assert.equal(alerts.at(-1),'Failed to add custom medication')
  assert.equal(document.querySelector('input[value=peptide]').checked,true)
  await unmount()
})

test('all eight locales contain category labels in their canonical medication section', () => {
  for(const [locale,value] of Object.entries(resources)) for(const key of ['category','categoryMedication','categorySupplement','categoryPeptide','chooseCategory','peptides','currentPeptides']) assert.equal(typeof value.translation.medications[key],'string',`${locale}.${key}`)
})

test('twenty peptide ingredients remain one entry through category edits and keep exact strengths', async () => {
  const state=fixture()
  await mount(React.createElement(Search,{user}))
  await click(button('Add Custom Medication'))
  await change(document.querySelector('input[placeholder="Brand or generic name"]'),'Fictional twenty-ingredient entry')
  await change(document.querySelector('input[placeholder="e.g., 10mg, 500mg"]'),'Literal parent directions')
  await change(document.querySelector('select'),'Once weekly')
  await click(document.querySelector('input[value="1"]'))
  await click(document.querySelector('input[value=peptide]'))
  for(let i=0;i<20;i++) {
    await click(button('Add ingredient'))
    const names=document.querySelectorAll('input[id$="-name"]')
    const strengths=document.querySelectorAll('input[id$="-strength"]')
    await change(names[i],`Fictional ingredient ${i+1}`)
    await change(strengths[i],`Literal label strength ${i+1} (not summed)`)
  }
  assert.equal(button('Add ingredient').disabled,true)
  await click(button('Add Custom Medication'))
  assert.equal(state.rows.length,1)
  assert.equal(state.rows[0].combination_ingredients.length,20)
  const ingredients=structuredClone(state.rows[0].combination_ingredients)
  await unmount()
  await mount(React.createElement(List,{user}))
  assert.equal(document.querySelectorAll('li').length,20)
  for(const category of ['medication','supplement','peptide']) {
    await click(document.querySelector('button[title=Edit]'))
    await click(document.querySelector(`input[value=${category}]`))
    await click(button('Save'))
    assert.equal(state.rows[0].category,category)
    assert.equal(state.rows[0].is_supplement,category==='supplement')
    assert.deepEqual(state.rows[0].combination_ingredients,ingredients)
    assert.deepEqual(state.rows[0].scheduled_weekdays,[1])
    assert.equal(state.rows[0].dosage,'Literal parent directions')
    assert.equal(document.querySelectorAll('li').length,20)
  }
  assert.equal(state.rows.length,1)
  await unmount()
})
