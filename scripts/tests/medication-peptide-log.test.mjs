import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import i18next from 'i18next'
import { I18nextProvider } from 'react-i18next'
import resources from '../../src/lib/i18nResources.js'

// Offline fictional fixtures only; no app dependency or lockfile changes.
const runtime = process.env.YFIT_TEST_DEPS || '/home/ubuntu/.manus/yfit-medication/test-deps'
const require = createRequire(path.join(runtime, 'package.json'))
const { JSDOM } = require('jsdom')
const rootPath = path.resolve(new URL('../..', import.meta.url).pathname)
const tempPath = path.join(rootPath, 'node_modules/.cache/yfit-peptide-log-tests')
await fs.mkdir(tempPath, { recursive: true })
await build({
  stdin: { contents: "export { default as MedicationLog } from './src/components/MedicationLog.jsx';", resolveDir: rootPath },
  bundle: true, platform: 'node', format: 'esm', jsx: 'automatic', packages: 'external',
  outfile: path.join(tempPath, 'ui-fixture.mjs'),
  plugins: [{ name: 'offline-fictional-supabase', setup(builder) {
    builder.onResolve({ filter: /(?:lib\/supabase)$/ }, () => ({ path: 'fictional-supabase', namespace: 'fixture' }))
    builder.onLoad({ filter: /.*/, namespace: 'fixture' }, () => ({ contents: 'export const supabase = { from: (...args) => globalThis.__peptideFixture.from(...args) };', loader: 'js' }))
  }}]
})
const { MedicationLog } = await import(pathToFileURL(path.join(tempPath, 'ui-fixture.mjs')))
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'https://fictional-peptide-test.invalid/' })
globalThis.window = dom.window
globalThis.document = dom.window.document
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true })
globalThis.IS_REACT_ACT_ENVIRONMENT = true
globalThis.fetch = () => { throw new Error('Network disabled for peptide log fixtures') }
const translations = structuredClone(resources)
// Exercise defaultValue labels even before peptide locale resources are present.
for (const value of Object.values(translations)) {
  for (const key of ['peptides', 'todaysPeptides', 'noPeptidesToday', 'overallPeptides']) delete value.translation.medications[key]
}
const i18n = i18next.createInstance()
await i18n.init({ lng: 'en', fallbackLng: 'en', resources: translations, interpolation: { escapeValue: false } })
const user = { id: 'fictional-peptide-user' }
let root
const waitForLoad = () => new Promise(resolve => setTimeout(resolve, 25))
const mount = async () => {
  root = createRoot(document.getElementById('root'))
  await act(async () => {
    root.render(React.createElement(I18nextProvider, { i18n }, React.createElement(MedicationLog, { user })))
    await waitForLoad()
  })
}
const unmount = async () => { await act(async () => root.unmount()) }
const click = async element => {
  assert.ok(element, 'a fictional actionable checkbox must exist')
  await act(async () => {
    element.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }))
    await waitForLoad()
  })
}
const panel = heading => [...document.querySelectorAll('h3')].find(element => element.textContent === heading && element.parentElement.classList.contains('p-6'))?.parentElement
const card = heading => [...document.querySelectorAll('h3')].find(element => element.textContent === heading && element.parentElement.parentElement.classList.contains('p-4'))?.parentElement.parentElement

function clientFixture({ legacy = false, failUpdate = false } = {}) {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const base = { user_id: user.id, is_active: true, frequency: 'Once daily' }
  const meds = legacy ? [
    { ...base, id: 'legacy-med', custom_name: 'Fictional legacy medication', is_supplement: null },
    { ...base, id: 'legacy-supp', custom_name: 'Fictional legacy supplement', is_supplement: true }
  ] : [
    { ...base, id: 'mixed-med', custom_name: 'Fictional explicit medication', category: 'medication', is_supplement: true },
    { ...base, id: 'mixed-supp', custom_name: 'Fictional explicit supplement', category: 'supplement', is_supplement: false },
    { ...base, id: 'mixed-peptide', custom_name: 'Fictional peptide', category: 'peptide', is_supplement: true, frequency: 'Twice daily' },
    { ...base, id: 'offday-peptide', custom_name: 'Fictional off-day peptide', category: 'peptide', frequency: 'Once weekly', scheduled_weekdays: [(today.getDay() + 1) % 7] },
    { ...base, id: 'unset-peptide', custom_name: 'Fictional unspecified peptide', category: 'peptide', frequency: 'Once weekly', scheduled_weekdays: null }
  ]
  const makeLog = (med, id, status, date = today, hour = 8) => ({
    id, user_id: user.id, user_medication_id: med.id,
    scheduled_time: new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour).toISOString(),
    status, actual_time: status === 'taken' ? date.toISOString() : null, user_medication: { ...med }
  })
  const rows = legacy ? meds.map(item => makeLog(item, `${item.id}-dose`, 'taken')) : [
    makeLog(meds[0], 'med-dose', 'taken'),
    makeLog(meds[1], 'supp-dose', 'taken'),
    { ...makeLog(meds[2], 'peptide-dose-taken', 'taken'), user_medication: { ...meds[2], category: 'supplement' } },
    makeLog(meds[2], 'peptide-dose-pending', 'skipped', today, 20),
    makeLog(meds[3], 'peptide-offday-taken', 'taken'),
    makeLog(meds[4], 'peptide-unspecified-taken', 'taken'),
    makeLog(meds[3], 'peptide-history-taken', 'taken', yesterday)
  ]
  const state = { rows, writes: [], reads: [] }
  globalThis.__peptideFixture = { from(table) {
    assert.ok(['user_medications', 'medication_logs'].includes(table))
    return {
      operation: 'read', filters: [],
      select(columns) { this.columns = columns; return this },
      eq(...args) { this.filters.push(['eq', ...args]); return this },
      gte(...args) { this.filters.push(['gte', ...args]); return this },
      lt(...args) { this.filters.push(['lt', ...args]); return this },
      order() { return this },
      insert(payload) { this.operation = 'insert'; this.payload = payload; return this },
      update(payload) { this.operation = 'update'; this.payload = payload; return this },
      then(resolve, reject) {
        if (this.operation === 'insert') throw new Error('Fixtures already contain every eligible dose; no rebuild is allowed')
        if (this.operation === 'update') {
          state.writes.push({ operation: this.operation, filters: structuredClone(this.filters), payload: this.payload })
          if (failUpdate) return Promise.resolve({ error: new Error('fictional update failure') }).then(resolve, reject)
          const id = this.filters.find(([op, key]) => op === 'eq' && key === 'id')?.[2]
          const row = state.rows.find(row => row.id === id)
          assert.ok(row)
          Object.assign(row, this.payload)
        } else {
          state.reads.push({ table, columns: this.columns, filters: structuredClone(this.filters) })
        }
        const data = table === 'user_medications' ? meds : state.rows.filter(row => this.filters.every(([op, key, value]) => {
          if (op === 'eq') return row[key] === value
          if (op === 'gte') return new Date(row[key]) >= new Date(value)
          if (op === 'lt') return new Date(row[key]) < new Date(value)
          return true
        }))
        return Promise.resolve({ data: structuredClone(data), error: null }).then(resolve, reject)
      }
    }
  }}
  return state
}

test('peptides have their own actionable group, adherence cards and persisted history with label fallbacks', async () => {
  const state = clientFixture()
  const before = structuredClone(state.rows)
  await mount()
  try {
    const peptidePanel = panel("Today's Peptides")
    assert.ok(peptidePanel)
    assert.equal(peptidePanel.querySelectorAll('button[role=checkbox]').length, 2)
    assert.match(peptidePanel.textContent, /Fictional peptide/)
    assert.match(peptidePanel.textContent, /No dose scheduled today/)
    assert.match(peptidePanel.textContent, /Choose dosing days in My Medications/)
    assert.doesNotMatch(panel("Today's Medications").textContent, /Fictional peptide/)
    assert.doesNotMatch(panel("Today's Supplements").textContent, /Fictional peptide/)
    assert.match(card("Today's Peptides").textContent, /50%/)
    assert.match(card("Today's Peptides").textContent, /1 of 2/)
    assert.match(card('Overall Peptides').textContent, /75%/)
    assert.match(card("Today's Medications").textContent, /100%/)
    assert.match(card("Today's Supplements").textContent, /100%/)
    const history = panel('Daily Breakdown')
    assert.ok(history)
    assert.match(history.textContent, /Peptides/)
    assert.match(history.textContent, /Fictional off-day peptide — Taken/)
    assert.match(history.textContent, /Fictional peptide — Missed/)
    assert.match(document.body.textContent, /Other doses recorded today/)
    assert.doesNotMatch(document.body.textContent, /medications\.(?:peptides|todaysPeptides|overallPeptides|noPeptidesToday)/)
    assert.equal(state.writes.length, 0)
    assert.deepEqual(state.rows, before)
    const logReads = state.reads.filter(read => read.table === 'medication_logs')
    assert.equal(logReads.length, 2)
    assert.ok(logReads.every(read => read.columns === '*, user_medication:user_medications(*, medication:medications(name))'))
    assert.ok(state.reads.every(read => read.filters.some(([op, key, value]) => op === 'eq' && key === 'user_id' && value === user.id)))
    await click(peptidePanel.querySelector('button[aria-checked=false]'))
    assert.equal(state.writes.length, 1)
    assert.equal(state.writes[0].operation, 'update')
    assert.ok(state.writes[0].filters.some(([op, key, value]) => op === 'eq' && key === 'id' && value === 'peptide-dose-pending'))
    assert.ok(state.writes[0].filters.some(([op, key, value]) => op === 'eq' && key === 'user_id' && value === user.id))
    assert.equal(state.writes[0].payload.status, 'taken')
    assert.ok(state.writes[0].payload.actual_time)
    assert.match(card("Today's Peptides").textContent, /100%/)
    assert.equal(panel("Today's Peptides").querySelectorAll('button[aria-checked=true]').length, 2)
    assert.deepEqual(state.rows.filter(row => row.id !== 'peptide-dose-pending'), before.filter(row => row.id !== 'peptide-dose-pending'))
    await click(panel("Today's Peptides").querySelector('button[aria-checked=true]'))
    assert.equal(state.writes.length, 2)
    assert.equal(state.writes[1].payload.status, 'skipped')
    assert.equal(state.writes[1].payload.actual_time, null)
    assert.match(card("Today's Peptides").textContent, /50%/)
  } finally {
    await unmount()
  }
})

test('absent category columns retain medication and supplement groups without creating peptide doses', async () => {
  const state = clientFixture({ legacy: true })
  await mount()
  try {
    assert.equal(panel("Today's Medications").querySelectorAll('button[role=checkbox]').length, 1)
    assert.equal(panel("Today's Supplements").querySelectorAll('button[role=checkbox]').length, 1)
    assert.equal(panel("Today's Peptides").querySelectorAll('button[role=checkbox]').length, 0)
    assert.match(panel("Today's Peptides").textContent, /No peptides to track today/)
    assert.match(card("Today's Peptides").textContent, /—/)
    assert.match(card("Today's Peptides").textContent, /0 of 0/)
    assert.equal(state.writes.length, 0)
  } finally {
    await unmount()
  }
})

test('failed peptide toggle displays a save error without rewriting taken off-day or historical records', async () => {
  const state = clientFixture({ failUpdate: true })
  const before = structuredClone(state.rows)
  await mount()
  try {
    await click(panel("Today's Peptides").querySelector('button[aria-checked=false]'))
    assert.equal(state.writes.length, 1)
    assert.ok(document.querySelector('[role=alert]'))
    assert.equal(panel("Today's Peptides").querySelectorAll('button[aria-checked=false]').length, 1)
    assert.equal(panel("Today's Peptides").querySelector('button[aria-checked=false]').disabled, false)
    assert.deepEqual(state.rows, before)
  } finally {
    await unmount()
  }
})
