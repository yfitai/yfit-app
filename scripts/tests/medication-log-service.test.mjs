import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  loadMedicationDayLogs, medicationDayBounds, medicationLocalDateKey,
  getActionableMedicationLogs, canToggleMedicationLog, calculateMedicationAdherence
} from '../../src/lib/medicationLogService.js'

const monday = new Date(2026, 10, 16, 12)
const daily = { id: 'daily-fixture', user_id: 'fixture-user', frequency: 'Once daily', custom_name: 'Fictional daily item', is_supplement: false }
const weekly = { id: 'weekly-fixture', user_id: 'fixture-user', frequency: 'Once weekly', scheduled_weekdays: [2], custom_name: 'Fictional weekly item', is_supplement: false }
const log = (med, status = 'skipped', date = monday, id = med.id) => ({
  id, user_id: 'fixture-user', user_medication_id: med.id,
  scheduled_time: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 8).toISOString(),
  status, actual_time: status === 'taken' ? date.toISOString() : null, user_medication: { ...med }
})

function clientFixture(initial, failRead = false, failInsert = false) {
  const state = { rows: structuredClone(initial), calls: [] }
  const client = {
    from(table) {
      assert.equal(table, 'medication_logs')
      const query = {
        op: 'read', filters: [],
        select(columns) { this.columns = columns; return this },
        eq(...args) { this.filters.push(['eq', ...args]); return this },
        gte(...args) { this.filters.push(['gte', ...args]); return this },
        lt(...args) { this.filters.push(['lt', ...args]); return this },
        order() { return this },
        insert(payload) { this.op = 'insert'; this.payload = payload; return this },
        then(resolve, reject) {
          state.calls.push({ op: this.op, filters: this.filters, payload: this.payload, columns: this.columns })
          if (this.op === 'insert') {
            if (failInsert) return Promise.resolve({ error: new Error('fixture insert failure') }).then(resolve, reject)
            state.rows.push(...this.payload.map((row, i) => ({ ...row, id: `fixture-insert-${i}` })))
          }
          return Promise.resolve({ data: structuredClone(state.rows), error: failRead ? new Error('fixture read failure') : null }).then(resolve, reject)
        }
      }
      return query
    }
  }
  return { client, state }
}

test('one missing daily log is inserted without deleting an existing taken or off-day record', async () => {
  const oldTaken = log(weekly, 'taken')
  const { client, state } = clientFixture([oldTaken])
  const result = await loadMedicationDayLogs(client, [daily, weekly], 'fixture-user', monday)
  assert.deepEqual(result[0], oldTaken)
  assert.equal(result.length, 2)
  assert.equal(state.calls.filter(call => call.op === 'insert').length, 1)
  assert.equal(state.calls.find(call => call.op === 'insert').payload[0].user_medication_id, daily.id)
  const reads = state.calls.filter(call => call.op === 'read')
  assert.ok(reads.every(call => call.filters.some(filter => filter[0] === 'eq' && filter[1] === 'user_id' && filter[2] === 'fixture-user')))
  await loadMedicationDayLogs(client, [daily, weekly], 'fixture-user', monday)
  assert.equal(state.rows.length, 2)
})

test('zero scheduled doses is a valid read-only state and preserves legacy rows', async () => {
  const legacy = log(weekly, 'taken')
  const { client, state } = clientFixture([legacy])
  assert.deepEqual(await loadMedicationDayLogs(client, [weekly], 'fixture-user', monday), [legacy])
  assert.equal(state.calls.length, 1)
})

test('read errors are propagated rather than generating records from an empty fallback', async () => {
  const { client, state } = clientFixture([], true)
  await assert.rejects(loadMedicationDayLogs(client, [daily], 'fixture-user', monday), /read failure/)
  assert.equal(state.calls.length, 1)
  assert.equal(state.rows.length, 0)
})

test('insert errors are propagated and cannot replace existing taken records', async () => {
  const saved = log(weekly, 'taken')
  const { client, state } = clientFixture([saved], false, true)
  await assert.rejects(loadMedicationDayLogs(client, [daily], 'fixture-user', monday), /insert failure/)
  assert.deepEqual(state.rows, [saved])
})

test('weekly off-day and unspecified schedules have no actionable checkbox or toggle', () => {
  const saved = log(weekly, 'taken')
  assert.deepEqual(getActionableMedicationLogs(weekly, [saved], monday), [])
  assert.equal(canToggleMedicationLog(saved, weekly, monday), false)
  const unset = { ...weekly, scheduled_weekdays: null }
  assert.equal(canToggleMedicationLog(saved, unset, monday), false)
})

test('daily checkbox is available and stale-day or foreign-medication toggles are refused', () => {
  const saved = log(daily, 'taken')
  assert.equal(canToggleMedicationLog(saved, daily, monday), true)
  assert.equal(canToggleMedicationLog(saved, daily, new Date(2026, 10, 17)), false)
  assert.equal(canToggleMedicationLog(saved, weekly, monday), false)
})

test('an already taken dose is displayed first when legacy extra logs exist', () => {
  const pending = log(daily, 'skipped', monday, 'pending-fixture')
  const taken = log(daily, 'taken', monday, 'taken-fixture')
  const rows = [pending, taken]
  assert.equal(getActionableMedicationLogs(daily, rows, monday)[0].id, 'taken-fixture')
  assert.deepEqual(rows, [pending, taken])
})

test('current-day totals exclude off-day legacy weekly rows without hiding history', () => {
  const yesterday = new Date(2026, 10, 15, 12)
  const prior = log(weekly, 'taken', yesterday, 'historical-fixture')
  const result = calculateMedicationAdherence([daily, weekly], [log(daily, 'taken'), log(weekly, 'taken'), prior], monday)
  assert.equal(result.stats.todayMedTaken, 1)
  assert.equal(result.stats.todayMedTotal, 1)
  const historical = result.breakdown.find(day => medicationLocalDateKey(day.date) === medicationLocalDateKey(yesterday))
  assert.equal(historical.medTotal, 1)
  assert.equal(historical.medTaken, 1)
  assert.equal(historical.medLogs[0].id, prior.id)
})

test('new selected weekdays never rewrite a past day denominator', () => {
  const yesterday = new Date(2026, 10, 15, 12)
  const before = log(weekly, 'taken', yesterday)
  const first = calculateMedicationAdherence([weekly], [before], monday)
  const second = calculateMedicationAdherence([{ ...weekly, scheduled_weekdays: [4] }], [before], monday)
  assert.deepEqual(first, second)
})

test('an empty scheduled day has zero totals, finite rates and no invented tracking day', () => {
  const result = calculateMedicationAdherence([weekly], [], monday)
  assert.equal(result.stats.todayMedTotal, 0)
  assert.equal(result.stats.daysTracked, 0)
  assert.equal(result.stats.overallMedRate, 0)
})

test('daily multiple-dose and custom supplement totals are preserved', () => {
  const med = { ...daily, frequency: 'Four times daily' }
  const supplement = { ...daily, id: 'supplement-fixture', is_supplement: true, frequency: 'Twice daily' }
  const result = calculateMedicationAdherence([med, supplement], [log(med, 'taken'), log(supplement, 'taken')], monday)
  assert.equal(result.stats.todayMedTotal, 4)
  assert.equal(result.stats.todayMedTaken, 1)
  assert.equal(result.stats.todaySuppTotal, 2)
  assert.equal(result.stats.todaySuppTaken, 1)
})

test('future and malformed historical log timestamps cannot distort statistics', () => {
  const future = log(daily, 'taken', new Date(2026, 10, 20))
  const invalid = { ...log(daily), scheduled_time: 'not-a-date' }
  const result = calculateMedicationAdherence([daily], [future, invalid], monday)
  assert.equal(result.stats.todayMedTaken, 0)
  assert.equal(result.stats.daysTracked, 1)
})

test('day bounds use consecutive local midnights', () => {
  const { start, end } = medicationDayBounds(monday)
  assert.equal(start.getHours(), 0)
  assert.equal(end.getHours(), 0)
  assert.equal(medicationLocalDateKey(start), '2026-11-16')
  assert.equal(medicationLocalDateKey(end), '2026-11-17')
})

test('the active medication log component/service contain no delete-and-regenerate path', () => {
  for (const path of ['../../src/components/MedicationLog.jsx', '../../src/lib/medicationLogService.js']) {
    const source = fs.readFileSync(new URL(path, import.meta.url), 'utf8')
    assert.equal(/\.delete\(\s*\)/.test(source), false, 'no Supabase delete operation; Set.delete(log.id) is local UI cleanup')
    assert.equal(source.includes('JSON.stringify'), false, 'must not debug-print health records')
  }
})

const peptide = { ...daily, id: 'peptide-fixture', custom_name: 'Fictional peptide item', category: 'peptide', frequency: 'Twice daily' }

test('peptide doses are inserted only when missing and joined reads remain compatible with absent category columns', async () => {
  const saved = log(peptide, 'taken')
  const { client, state } = clientFixture([saved])
  await loadMedicationDayLogs(client, [peptide], 'fixture-user', monday)
  assert.deepEqual(state.rows[0], saved)
  assert.equal(state.rows.length, 2)
  assert.deepEqual(state.calls.find(call => call.op === 'insert').payload.map(row => row.user_medication_id), [peptide.id])
  assert.ok(state.calls.filter(call => call.op === 'read').every(call => call.columns === '*, user_medication:user_medications(*, medication:medications(name))'))
  await loadMedicationDayLogs(client, [peptide], 'fixture-user', monday)
  assert.equal(state.rows.length, 2, 'no duplicate rebuild on refresh')
})

test('peptide adherence adds all named fields without counting peptides as medication or supplement', () => {
  const rows = [log(peptide, 'taken', monday, 'peptide-taken'), log(peptide, 'skipped', monday, 'peptide-skipped')]
  const result = calculateMedicationAdherence([peptide], rows, monday)
  const day = result.breakdown[0]
  assert.deepEqual(day.peptideLogs, rows)
  assert.equal(day.peptideTaken, 1)
  assert.equal(day.peptideTotal, 2)
  assert.equal(day.peptideMissed, 1)
  assert.equal(day.peptideRate, 50)
  assert.equal(day.missedPeptides.length, 1)
  assert.equal(day.missedPeptides[0].medication_name, peptide.custom_name)
  assert.equal(day.medTotal, 0)
  assert.equal(day.suppTotal, 0)
  assert.deepEqual(result.stats, {
    todayMedTaken: 0, todayMedTotal: 0, todayMedRate: 0,
    todaySuppTaken: 0, todaySuppTotal: 0, todaySuppRate: 0,
    todayPeptideTaken: 1, todayPeptideTotal: 2, todayPeptideRate: 50,
    overallMedRate: 0, overallSuppRate: 0, overallPeptideRate: 50, daysTracked: 1
  })
})

test('valid explicit categories take precedence while legacy NULL and invalid categories retain boolean fallback', () => {
  const items = [
    { ...daily, id: 'explicit-med', category: 'medication', is_supplement: true },
    { ...daily, id: 'explicit-supp', category: 'supplement', is_supplement: false },
    { ...daily, id: 'explicit-peptide', category: 'peptide', is_supplement: true },
    { ...daily, id: 'null-med', category: null, is_supplement: null },
    { ...daily, id: 'absent-med', is_supplement: null },
    { ...daily, id: 'invalid-supp', category: 'unknown', is_supplement: true },
    { ...daily, id: 'truthy-med', category: null, is_supplement: 'true' }
  ]
  const result = calculateMedicationAdherence(items, items.map(item => log(item, 'taken')), monday)
  assert.equal(result.stats.todayMedTotal, 4)
  assert.equal(result.stats.todayMedTaken, 4)
  assert.equal(result.stats.todaySuppTotal, 2)
  assert.equal(result.stats.todaySuppTaken, 2)
  assert.equal(result.stats.todayPeptideTotal, 1)
  assert.equal(result.stats.todayPeptideTaken, 1)
})

test('today category edits retain taken counts using current items even when the joined row is stale or absent', () => {
  for (const category of ['medication', 'supplement', 'peptide']) {
    for (const joined of [{ ...daily, category: 'medication' }, { ...daily, category: 'supplement', is_supplement: true }, { ...daily, category: 'peptide' }, null, undefined]) {
      const current = { ...daily, category }
      const saved = { ...log(current, 'taken'), user_medication: joined }
      const before = structuredClone(saved)
      const result = calculateMedicationAdherence([current], [saved], monday)
      const prefix = category === 'medication' ? 'Med' : category === 'supplement' ? 'Supp' : 'Peptide'
      assert.equal(result.stats[`today${prefix}Total`], 1)
      assert.equal(result.stats[`today${prefix}Taken`], 1)
      assert.equal(result.stats[`today${prefix}Rate`], 100)
      assert.deepEqual(saved, before, 'classification must not mutate or relabel stored rows')
    }
  }
})

test('historical classification follows the joined category rather than current active items or a category snapshot', () => {
  const yesterday = new Date(2026, 10, 15, 12)
  const current = { ...peptide, frequency: 'Once weekly', scheduled_weekdays: [4] }
  const saved = { ...log({ ...current, category: 'supplement' }, 'taken', yesterday), category: 'medication' }
  const first = calculateMedicationAdherence([current], [saved], monday)
  const historical = first.breakdown.find(day => medicationLocalDateKey(day.date) === medicationLocalDateKey(yesterday))
  assert.equal(historical.suppTotal, 1)
  assert.equal(historical.suppTaken, 1)
  assert.equal(historical.peptideTotal, 0)
  assert.equal(historical.medTotal, 0)
  assert.equal(first.stats.daysTracked, 1)
  const joinedEdit = { ...saved, user_medication: { ...saved.user_medication, category: 'peptide' } }
  const second = calculateMedicationAdherence([current], [joinedEdit], monday)
  const updatedHistorical = second.breakdown.find(day => medicationLocalDateKey(day.date) === medicationLocalDateKey(yesterday))
  assert.equal(updatedHistorical.peptideTaken, 1)
  assert.equal(updatedHistorical.peptideTotal, 1)
  assert.equal(updatedHistorical.suppTotal, 0)
  assert.equal(second.stats.overallPeptideRate, 100)
})

test('off-day and missing-weekday peptides preserve historical doses without becoming actionable today', async () => {
  const yesterday = new Date(2026, 10, 15, 12)
  for (const scheduled_weekdays of [[2], null, undefined]) {
    const item = { ...peptide, frequency: 'Once weekly', scheduled_weekdays }
    const todayLog = log(item, 'taken')
    const prior = log(item, 'taken', yesterday, 'peptide-history')
    assert.deepEqual(getActionableMedicationLogs(item, [todayLog], monday), [])
    assert.equal(canToggleMedicationLog(todayLog, item, monday), false)
    const { client, state } = clientFixture([todayLog])
    assert.deepEqual(await loadMedicationDayLogs(client, [item], 'fixture-user', monday), [todayLog])
    assert.equal(state.calls.length, 1)
    const result = calculateMedicationAdherence([item], [todayLog, prior], monday)
    assert.equal(result.stats.todayPeptideTotal, 0)
    assert.equal(result.stats.todayPeptideTaken, 0)
    assert.equal(result.stats.daysTracked, 1)
    assert.equal(result.stats.overallPeptideRate, 100)
    const historical = result.breakdown.find(day => medicationLocalDateKey(day.date) === medicationLocalDateKey(yesterday))
    assert.deepEqual(historical.peptideLogs, [prior])
  }
})

test('peptide multiple-dose history retains recorded denominator and existing per-day average semantics', () => {
  const yesterday = new Date(2026, 10, 15, 12)
  const twoDaysAgo = new Date(2026, 10, 14, 12)
  const historicalRows = [
    log(peptide, 'taken', yesterday, 'history-one-taken'),
    log(peptide, 'skipped', yesterday, 'history-one-missed'),
    log(peptide, 'skipped', yesterday, 'history-one-extra'),
    log(peptide, 'taken', twoDaysAgo, 'history-two-taken')
  ]
  const snapshots = structuredClone(historicalRows)
  const result = calculateMedicationAdherence([peptide], historicalRows, monday)
  assert.equal(result.stats.todayPeptideRate, 0)
  assert.equal(result.stats.overallPeptideRate, 44, 'average of day rates (0%, 33%, 100%), not a pooled dose rate')
  assert.equal(result.stats.daysTracked, 3)
  const prior = result.breakdown.find(day => medicationLocalDateKey(day.date) === medicationLocalDateKey(yesterday))
  assert.equal(prior.peptideTotal, 3, 'historical extra record is not truncated to current twice-daily schedule')
  assert.equal(prior.peptideMissed, 2)
  assert.equal(prior.missedPeptides.length, 2)
  assert.deepEqual(historicalRows, snapshots)
})

test('medication, supplement and peptide statistics remain independent on a mixed tracking day', () => {
  const supplement = { ...daily, id: 'mixed-supp', category: 'supplement', frequency: 'Twice daily' }
  const currentPeptide = { ...peptide, frequency: 'Three times daily' }
  const result = calculateMedicationAdherence([daily, supplement, currentPeptide], [log(daily, 'taken'), log(supplement, 'taken'), log(currentPeptide, 'taken')], monday)
  assert.equal(result.stats.todayMedRate, 100)
  assert.equal(result.stats.todaySuppRate, 50)
  assert.equal(result.stats.todayPeptideRate, 33)
  assert.equal(result.stats.daysTracked, 1)
  assert.equal(result.breakdown[0].missedMeds.length, 0)
  assert.equal(result.breakdown[0].missedSupps.length, 1)
  assert.equal(result.breakdown[0].missedPeptides.length, 2)
})
