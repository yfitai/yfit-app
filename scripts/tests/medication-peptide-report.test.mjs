import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import vm from 'node:vm'
import { createRequire } from 'node:module'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { transform } from 'esbuild'
import { jsPDF } from 'jspdf'
import * as ingredients from '../../src/lib/medicationIngredients.js'
import * as schedule from '../../src/lib/medicationSchedule.js'
import * as category from '../../src/lib/medicationCategory.js'

// Everything runs in memory. No real profile, credentials, DB, network, PDF
// save, build, cache or dependency-manifest change is needed.
const require = createRequire(import.meta.url)
const originalFetch = globalThis.fetch
globalThis.fetch = () => { throw new Error('Network disabled in fictional peptide tests') }
test.after(() => { globalThis.fetch = originalFetch })
const t = (key, fallback) => typeof fallback === 'string' ? fallback : key
const user = { id: 'fictional-peptide-user', email: 'fictional@example.invalid' }
const ids = [1, 2, 3].map(n => `00000000-0000-0000-0000-${String(n).padStart(12, '0')}`)
const strengths = Array.from({ length: 20 }, (_, index) => ({ name: `Ingredient ${index + 1}`, dosage: `${index + 1} literal units`, medication_id: null }))
const peptide = {
  id: 'fictional-peptide', user_id: user.id, is_active: true,
  category: 'peptide', is_supplement: true, custom_name: 'Fictional peptide blend',
  dosage: '0.25 mL (literal label; no conversion)', frequency: 'Twice weekly',
  scheduled_weekdays: [1, 4], start_date: '2026-01-01', route: 'Literal route',
  notes: 'Fictional peptide notes', prescriber_name: 'Fictional peptide provider',
  combination_ingredients: strengths
}
const activeRows = [
  { id: 'fictional-null', user_id: user.id, is_active: true, is_supplement: null, custom_name: 'Legacy NULL medication' },
  { id: 'fictional-explicit-med', user_id: user.id, is_active: true, category: 'medication', is_supplement: true, custom_name: 'Explicit medication wins' },
  { id: 'fictional-explicit-sup', user_id: user.id, is_active: true, category: 'supplement', is_supplement: false, custom_name: 'Explicit supplement wins' },
  { id: 'fictional-legacy-sup', user_id: user.id, is_active: true, is_supplement: true, custom_name: 'Legacy custom supplement' },
  peptide,
  { id: 'fictional-inactive', user_id: user.id, is_active: false, category: 'peptide', custom_name: 'Inactive peptide excluded' }
]
const legacy = [{ id: 'fictional-legacy-vitamin', user_id: user.id, is_active: true, supplement: { name: 'Legacy catalog vitamin' }, dosage: 'Literal vitamin dose' }]

function client({ rows = activeRows, supplements = legacy, failActive = false } = {}) {
  const calls = []
  return { calls, from(table) {
    const call = { table, filters: [] }
    calls.push(call)
    const q = {
      select(value) { call.select = value; return q },
      eq(key, value) { call.filters.push([key, value]); return q },
      order() { return q },
      in(key, value) { call.ids = value; return q },
      or(value) { call.or = value; return q },
      then(resolve, reject) {
        let data = table === 'user_medications' ? rows : table === 'user_supplements' ? supplements : []
        if (table === 'medications') data = (call.ids || []).map(id => ({ id, name: `Catalog ${id.slice(-1)}` }))
        if (table === 'drug_interactions') data = [{ drug_a_id: ids[0], drug_b_id: ids[1], severity: 'major', description: 'Fictional peptide catalog conflict', management: 'Fictional professional review' }]
        data = data.filter(row => call.filters.every(([key, value]) => row[key] === value))
        return Promise.resolve({ data, error: table === 'user_medications' && failActive ? new Error('Fictional failure') : null }).then(resolve, reject)
      }
    }
    return q
  } }
}

async function harness(name, db, PDF = jsPDF) {
  let cursor = 0, refCursor = 0, collectEffects = true
  const states = [], refs = [], effects = [], alerts = []
  const hooks = {
    ...React,
    useState(value) {
      const index = cursor++
      if (!(index in states)) states[index] = typeof value === 'function' ? value() : value
      return [states[index], next => { states[index] = typeof next === 'function' ? next(states[index]) : next }]
    },
    useEffect(callback) { if (collectEffects) effects.push(callback) },
    useRef(value) { return refs[refCursor++] ||= { current: value } },
    useCallback(callback) { return callback },
    useId() { return 'fictional-form' }
  }
  const translation = { useTranslation: () => ({ t, i18n: { language: 'en', resolvedLanguage: 'en' } }) }
  // Also replace nested ingredient editor rather than accessing any real client.
  const modules = {
    react: hooks, 'react-i18next': translation,
    '../lib/supabase': { supabase: db, getUserProfile: async () => ({ full_name: 'Fictional Patient' }) },
    '../lib/medicationIngredients': ingredients, '../lib/medicationSchedule': schedule,
    '../lib/medicationCategory': category,
    './MedicationIngredientEditor': { __esModule: true, default: () => React.createElement('div', { 'data-fictional-editor': true }) },
    jspdf: { jsPDF: PDF }
  }
  const source = await fs.readFile(new URL(`../../src/components/${name}.jsx`, import.meta.url), 'utf8')
  const { code } = await transform(source, { loader: 'jsx', jsx: 'automatic', format: 'cjs' })
  const module = { exports: {} }
  vm.runInThisContext(`(function(require,module,exports,alert,confirm,window){${code}\n})`)(
    id => id in modules ? modules[id] : require(id), module, module.exports,
    value => alerts.push(value), () => true, { print() {} }
  )
  const tree = () => {
    cursor = 0; refCursor = 0
    const result = module.exports.default({ user })
    collectEffects = false
    return result
  }
  return {
    states, alerts, db, tree,
    markup: () => renderToStaticMarkup(tree()),
    async load() {
      tree()
      effects.forEach(callback => callback())
      // Effects trigger async reads; settle mock queries and chained checks.
      await new Promise(resolve => setTimeout(resolve, 10))
    }
  }
}
function nodes(node, predicate, result = []) {
  if (node && typeof node === 'object') {
    if (predicate(node)) result.push(node)
    React.Children.forEach(node.props?.children, child => nodes(child, predicate, result))
  }
  return result
}
function text(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  return node ? React.Children.toArray(node.props?.children).map(text).join('') : ''
}
function button(tree, label) {
  const match = nodes(tree, node => node.type === 'button' && text(node).includes(label)).at(-1)
  assert.ok(match, `Missing button ${label}`)
  return match
}
function reportPDF() {
  const trace = [], saves = []
  function PDF(options) {
    const doc = new jsPDF(options), original = doc.text.bind(doc)
    doc.text = (value, x, y, ...rest) => {
      trace.push({ value: String(value), x, y, page: doc.internal.getCurrentPageInfo().pageNumber })
      return original(value, x, y, ...rest)
    }
    doc.save = name => saves.push(name)
    return doc
  }
  return { PDF, trace, saves }
}

// Shared helper is the production implementation owned by the parent task.
test('shared category classification honors explicit overrides and keeps NULL medications', () => {
  const groups = category.groupMedicationsByCategory(activeRows.filter(row => row.is_active))
  assert.deepEqual(groups.medication.map(row => row.id), ['fictional-null', 'fictional-explicit-med'])
  assert.deepEqual(groups.supplement.map(row => row.id), ['fictional-explicit-sup', 'fictional-legacy-sup'])
  assert.deepEqual(groups.peptide.map(row => row.id), ['fictional-peptide'])
  assert.equal(category.getMedicationCategory({ category: 'invalid', is_supplement: null }), 'medication')
  assert.equal(category.getMedicationCategory({ category: 'peptide', is_supplement: null }), 'peptide')
})

test('provider report reads all active rows once and retains the legacy vitamin join without duplication', async () => {
  const report = await harness('ProviderReport', client())
  await report.load()
  const html = report.markup()
  const medicationQuery = report.db.calls.filter(call => call.table === 'user_medications')
  assert.equal(medicationQuery.length, 1)
  assert.deepEqual(medicationQuery[0].filters, [['user_id', user.id], ['is_active', true]])
  const vitaminQuery = report.db.calls.find(call => call.table === 'user_supplements')
  assert.equal(vitaminQuery.select, '*, supplement:vitamins_supplements(*)')
  for (const value of ['Legacy NULL medication', 'Explicit medication wins', 'Explicit supplement wins', 'Legacy custom supplement', 'Legacy catalog vitamin', 'Current Peptides', 'Fictional Patient']) assert.ok(html.includes(value), value)
  assert.doesNotMatch(html, /Inactive peptide excluded/)
  assert.equal((html.match(/Fictional peptide blend/g) || []).length, 1)
  const sections = nodes(report.tree(), node => node.type === 'section')
  const meds = sections.find(node => node.props['aria-label'] === 'Current Medications')
  const peptides = sections.find(node => node.props['aria-label'] === 'Current Peptides')
  assert.doesNotMatch(text(meds), /Fictional peptide blend|Explicit supplement wins/)
  assert.match(text(peptides), /Fictional peptide blend/)
  for (const value of [peptide.dosage, peptide.frequency, 'Monday, Thursday', peptide.route, peptide.notes, peptide.prescriber_name, new Date(peptide.start_date).toLocaleDateString()]) assert.ok(text(peptides).includes(value), value)
  assert.equal(nodes(peptides, node => node.type === 'li').length, 20)
  assert.match(html, /break-inside:avoid;page-break-inside:avoid/)
})

test('multi-page PDF has a separate peptide section and keeps all 20 literal strengths and details with an ordinary parent', async () => {
  const fillers = Array.from({ length: 14 }, (_, index) => ({ id: `fictional-fill-${index}`, user_id: user.id, is_active: true, custom_name: `Filler ${index}`, dosage: 'Literal dose', frequency: 'Once daily' }))
  const pdf = reportPDF()
  const report = await harness('ProviderReport', client({ rows: [...fillers, peptide], supplements: [] }), pdf.PDF)
  await report.load()
  await button(report.tree(), 'Download PDF').props.onClick()
  assert.deepEqual(report.alerts, [])
  assert.equal(pdf.saves.length, 1)
  assert.ok(new Set(pdf.trace.map(row => row.page)).size > 1)
  const heading = pdf.trace.find(row => row.value === 'Current Peptides')
  const title = pdf.trace.find(row => row.value === '1. Fictional peptide blend')
  assert.ok(heading && title)
  assert.equal(pdf.trace.filter(row => row.value.includes('Fictional peptide blend')).length, 1)
  const strengthLines = pdf.trace.filter(row => row.x === 32 && row.value.startsWith('- Ingredient '))
  assert.equal(strengthLines.length, 20)
  assert.ok(strengthLines.every(row => row.page === title.page))
  const peptideLines = pdf.trace.slice(pdf.trace.indexOf(title))
  for (const value of [peptide.dosage, 'Frequency: Twice weekly', 'Dosing days: Monday, Thursday', 'Route: Literal route', 'Started:', peptide.notes, peptide.prescriber_name]) {
    const line = peptideLines.find(row => row.value.includes(value))
    assert.ok(line, value)
    assert.equal(line.page, title.page, value)
  }
  // jsPDF's A4 height is approximately 297.00008 mm, so footer y can be
  // fractionally above 292; medication/peptide body stays above the footer.
  assert.ok(pdf.trace.every(row => row.y >= 9 && row.y <= 293))
  assert.ok(pdf.trace.filter(row => [26, 32].includes(row.x)).every(row => row.y >= 20 && row.y <= 282))
})

test('oversized peptide PDF groups paginate safely line-by-line and cap ingredients at 20', async () => {
  const huge = { ...peptide, combination_ingredients: [...strengths, { name: 'Ingredient 21 excluded', dosage: '21 literal units' }], notes: 'Oversized literal notes '.repeat(900), prescriber_name: 'Long literal provider '.repeat(40) }
  const pdf = reportPDF()
  const report = await harness('ProviderReport', client({ rows: [huge], supplements: [] }), pdf.PDF)
  await report.load()
  assert.doesNotMatch(report.markup(), /Ingredient 21 excluded/)
  await button(report.tree(), 'Download PDF').props.onClick()
  assert.deepEqual(report.alerts, [])
  const body = pdf.trace.filter(row => [26, 32].includes(row.x))
  assert.ok(body.every(row => row.y >= 20 && row.y <= 282))
  assert.ok(new Set(body.map(row => row.page)).size > 1)
  assert.doesNotMatch(pdf.trace.map(row => row.value).join(' '), /Ingredient 21 excluded/)
})

test('checker peptide-only list shows its count/table, unresolved warning and no false empty list', async () => {
  const checker = await harness('InteractionChecker', client({ rows: [peptide], supplements: [] }))
  await checker.load()
  const html = checker.markup()
  assert.match(html, /Current peptides/)
  assert.match(html, /Fictional peptide blend/)
  assert.match(html, /Unmatched or incomplete medication\/ingredient records/)
  assert.match(html, /An empty result is not clinical clearance/)
  assert.doesNotMatch(html, /No medications to check|safe to take/i)
  const summaries = nodes(checker.tree(), node => node.type === 'div' && node.props.className?.includes('items-center'))
  assert.ok(summaries.some(node => text(node) === '1Peptides'))
  assert.equal(nodes(checker.tree(), node => node.type === 'table').length, 1)
  assert.deepEqual(checker.db.calls.find(call => call.table === 'user_medications').filters, [['user_id', user.id], ['is_active', true]])
})

test('checker checks across categories and proposed comparison remains unsaved with peptides included', async () => {
  const knownPeptide = { ...peptide, combination_ingredients: null, medication_id: ids[0] }
  const med = { id: 'fictional-med', user_id: user.id, is_active: true, category: 'medication', is_supplement: null, custom_name: 'Fictional interacting medication', dosage: 'Literal med dose', medication_id: ids[1] }
  const checker = await harness('InteractionChecker', client({ rows: [knownPeptide, med], supplements: [] }))
  await checker.load()
  let html = checker.markup()
  assert.match(html, /Fictional peptide catalog conflict/)
  assert.match(html, /Fictional professional review/)
  assert.equal(nodes(checker.tree(), node => node.type === 'table').length, 2)
  let tree = checker.tree()
  nodes(tree, node => node.type === 'input' && node.props.id === 'fictional-form-name')[0].props.onChange({ target: { value: 'Fictional unsaved proposal' } })
  tree = checker.tree()
  nodes(tree, node => node.type === 'input' && node.props.id === 'fictional-form-dose')[0].props.onChange({ target: { value: 'Literal proposed dose' } })
  await nodes(checker.tree(), node => node.type === 'form')[0].props.onSubmit({ preventDefault() {} })
  html = checker.markup()
  assert.match(html, /Current list plus proposed medication: comparison result/)
  assert.match(html, /Fictional unsaved proposal/)
  assert.match(html, /An empty result is not clinical clearance/)
  assert.match(html, /Current peptides/)
  assert.equal(checker.db.calls.filter(call => call.table === 'user_medications').length, 2)
  assert.ok(checker.db.calls.filter(call => call.table === 'medications').every(call => call.ids.includes(ids[0]) && call.ids.includes(ids[1])))
  assert.ok(checker.db.calls.every(call => !call.insert && !call.update))
  nodes(checker.tree(), node => node.type === 'input' && node.props.id === 'fictional-form-dose')[0].props.onChange({ target: { value: 'Changed literal draft dose' } })
  assert.doesNotMatch(checker.markup(), /Current list plus proposed medication: comparison result/)
})

test('checker empty list renders empty help but a failed active read never grants clearance', async () => {
  const empty = await harness('InteractionChecker', client({ rows: [], supplements: [] }))
  await empty.load()
  assert.match(empty.markup(), /No medications to check/)
  const failed = await harness('InteractionChecker', client({ failActive: true }))
  await failed.load()
  const html = failed.markup()
  assert.match(html, /The current check could not be completed/)
  assert.doesNotMatch(html, /No medications to check|No recorded catalog pair interactions returned/)
})
