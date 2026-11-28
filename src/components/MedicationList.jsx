import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { supabase } from '../lib/supabase'
import { Pill, Edit, Trash2, AlertCircle, Calendar, Leaf } from 'lucide-react'
import MedicationWeekdayPicker from './MedicationWeekdayPicker'
import { getWeeklyDoseCount, validateScheduledWeekdays, normalizeScheduledWeekdays, formatScheduledWeekdays, isWeeklyScheduleUnspecified } from '../lib/medicationSchedule'
import MedicationIngredientEditor from './MedicationIngredientEditor'
import { getMedicationIngredients, getMedicationIngredientLines, normalizeMedicationIngredients } from '../lib/medicationIngredients'
import MedicationCategoryPicker from './MedicationCategoryPicker'
import { getMedicationCategory, groupMedicationsByCategory, medicationCategoryFields, MEDICATION_CATEGORY_LABEL_KEYS } from '../lib/medicationCategory'

// Map stored English values to translation keys for display
// Build case-insensitive lookup helpers
const _FREQUENCY_KEY_MAP = {
  'Once daily': 'medications.onceDaily',
  'Twice daily': 'medications.twiceDaily',
  'Three times daily': 'medications.threeTimesDaily',
  'Four times daily': 'medications.fourTimesDaily',
  'Every other day': 'medications.everyOtherDay',
  'Once weekly': 'medications.onceWeekly',
  'Twice weekly': 'medications.twiceWeekly',
  'As needed': 'medications.asNeeded',
}
const FREQUENCY_KEY_MAP = new Proxy(_FREQUENCY_KEY_MAP, {
  get(target, key) {
    if (typeof key !== 'string') return target[key]
    // Exact match first
    if (key in target) return target[key]
    // Case-insensitive fallback
    const lower = key.toLowerCase()
    const found = Object.keys(target).find(k => k.toLowerCase() === lower)
    return found ? target[found] : undefined
  }
})
const _ROUTE_KEY_MAP = {
  'Oral': 'medications.oral',
  'Injection': 'medications.injection',
  'Topical': 'medications.topical',
  'Inhalation': 'medications.inhalation',
  'Inhaled': 'medications.inhalation',
  'Sublingual': 'medications.sublingual',
  'Rectal': 'medications.rectal',
  'Transdermal': 'medications.transdermal',
  'Nasal': 'medications.nasal',
  'Ophthalmic': 'medications.ophthalmic',
  'Otic': 'medications.otic',
  'Other': 'medications.other',
}
const ROUTE_KEY_MAP = new Proxy(_ROUTE_KEY_MAP, {
  get(target, key) {
    if (typeof key !== 'string') return target[key]
    if (key in target) return target[key]
    const lower = key.toLowerCase()
    const found = Object.keys(target).find(k => k.toLowerCase() === lower)
    return found ? target[found] : undefined
  }
})

export default function MedicationList({ user, onAddMedication }) {
  const { t, i18n } = useTranslation()
  const [medications, setMedications] = useState([])
  const [supplements, setSupplements] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [peptides, setPeptides] = useState([])

  useEffect(() => {
    loadData()
  }, [user])

  const loadData = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('user_medications')
        .select('*, medication:medications(*)')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .order('created_at', { ascending: false })
      if (error) throw error
      const groups = groupMedicationsByCategory(data || [])
      setMedications(groups.medication)
      setSupplements(groups.supplement)
      setPeptides(groups.peptide)
    } catch (error) {
      console.error('Error loading medications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setEditForm({
      category: getMedicationCategory(item),
      dosage: item.dosage,
      frequency: item.frequency,
      scheduled_weekdays: item.scheduled_weekdays || [],
      combination_ingredients: getMedicationIngredients(item).map(ingredient => ({ ...ingredient })),
      route: item.route || 'Oral',
      notes: item.notes || ''
    })
  }

  const handleSaveEdit = async () => {
    if (!validateScheduledWeekdays(editForm.frequency, editForm.scheduled_weekdays)) {
      alert(t(getWeeklyDoseCount(editForm.frequency) === 1 ? 'medications.chooseOneDay' : 'medications.chooseTwoDays'))
      return
    }

    let combinationIngredients
    try {
      combinationIngredients = normalizeMedicationIngredients(editForm.combination_ingredients)
    } catch {
      alert(t('medications.ingredientRequired', 'Each ingredient needs a name and prescribed strength. Choose a valid catalog match or leave it unmatched.'))
      return
    }

    try {
      const { error } = await supabase
        .from('user_medications')
        .update({
          ...editForm,
          ...medicationCategoryFields(editForm.category),
          scheduled_weekdays: normalizeScheduledWeekdays(editForm.frequency, editForm.scheduled_weekdays),
          combination_ingredients: combinationIngredients
        })
        .eq('id', editingId)
        .eq('user_id', user.id)

      if (error) throw error

      setEditingId(null)
      await loadData()
    } catch (error) {
      console.error('Error updating:', error)
      alert('Failed to update')
    }
  }

  const handleDiscontinue = async (itemId) => {
    if (!confirm('Are you sure you want to remove this item?')) return

    try {
      const { error } = await supabase
        .from('user_medications')
        .update({ is_active: false })
        .eq('id', itemId)
        .eq('user_id', user.id)

      if (error) throw error

      await loadData()
    } catch (error) {
      console.error('Error discontinuing:', error)
      alert('Failed to discontinue medication')
    }
  }

  const renderItem = (item) => {
    const category = getMedicationCategory(item)
    const isSupplement = category === 'supplement'
    const isEditing = editingId === item.id;
    const ingredientLines = getMedicationIngredientLines(item)

    return (
      <div
        key={item.id}
        className="border border-teal-200 rounded-lg p-5 hover:shadow-md transition-all bg-gradient-to-br from-teal-50 to-cyan-50"
      >
        {isEditing ? (
          // Edit Mode
          <div className="space-y-4">
            <MedicationCategoryPicker value={editForm.category} onChange={(category) => setEditForm({ ...editForm, category })} />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('medications.dosage')}
              </label>
              <input
                type="text"
                value={editForm.dosage}
                onChange={(e) => setEditForm({ ...editForm, dosage: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('medications.frequency')}
              </label>
              <select
                value={editForm.frequency}
                onChange={(e) => setEditForm({ ...editForm, frequency: e.target.value, scheduled_weekdays: [] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="Once daily">{t('medications.onceDaily')}</option>
                <option value="Twice daily">{t('medications.twiceDaily')}</option>
                <option value="Three times daily">{t('medications.threeTimesDaily')}</option>
                <option value="Four times daily">{t('medications.fourTimesDaily')}</option>
                <option value="Every other day">{t('medications.everyOtherDay')}</option>
                <option value="Once weekly">{t('medications.onceWeekly')}</option>
                <option value="Twice weekly">{t('medications.twiceWeekly')}</option>
                <option value="As needed">{t('medications.asNeeded')}</option>
              </select>
            </div>
            <MedicationWeekdayPicker
              frequency={editForm.frequency}
              days={editForm.scheduled_weekdays}
              onChange={(days) => setEditForm({ ...editForm, scheduled_weekdays: days })}
            />
            <MedicationIngredientEditor
              value={editForm.combination_ingredients}
              onChange={(ingredients) => setEditForm({ ...editForm, combination_ingredients: ingredients })}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('medications.route')}
              </label>
              <select
                value={editForm.route}
                onChange={(e) => setEditForm({ ...editForm, route: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="Oral">{t('medications.oral')}</option>
                <option value="Injection">{t('medications.injection')}</option>
                <option value="Topical">{t('medications.topical')}</option>
                <option value="Inhalation">{t('medications.inhalation')}</option>
                <option value="Rectal">{t('medications.rectal')}</option>
                <option value="Other">{t('medications.other')}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('medications.notes', 'Notes')}
              </label>
              <textarea
                value={editForm.notes}
                onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                {t('common.save', 'Save')}
              </button>
              <button
                onClick={() => setEditingId(null)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
              >
                {t('common.cancel')}
              </button>
            </div>
          </div>
        ) : (
          // Display Mode
          <div>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  category === 'peptide' ? 'bg-purple-100' : isSupplement ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  {isSupplement ? (
                    <Leaf className="w-5 h-5 text-green-600" />
                  ) : (
                    <Pill className={`w-5 h-5 ${category === 'peptide' ? 'text-purple-600' : 'text-blue-600'}`} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.medication?.name || item.custom_name}
                  </h3>
                  <p className="text-xs text-gray-600">{t(MEDICATION_CATEGORY_LABEL_KEYS[category])}</p>
                  {ingredientLines.length > 0 && (
                    <ul className="mt-1 pl-5 list-disc space-y-1 text-sm text-gray-700" aria-label={t('medications.ingredients', 'Ingredients')}>
                      {ingredientLines.map((line, index) => <li key={index} className="break-words">{line}</li>)}
                    </ul>
                  )}
                  {item.medication?.generic_name && item.medication.name !== item.medication.generic_name && (
                    <p className="text-sm text-gray-500">
                      {t('medications.generic', 'Generic')}: {item.medication.generic_name}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => handleEdit(item)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDiscontinue(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Details Section - Always Visible */}
            <div className="space-y-2 pl-13">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <span className="font-medium text-gray-900">{item.dosage}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-700">{FREQUENCY_KEY_MAP[item.frequency] ? t(FREQUENCY_KEY_MAP[item.frequency]) : item.frequency}</span>
                {item.route && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-700">{ROUTE_KEY_MAP[item.route] ? t(ROUTE_KEY_MAP[item.route]) : item.route}</span>
                  </>
                )}
              </div>
              
              {getWeeklyDoseCount(item.frequency) > 0 && (
                <p className={`text-sm ${isWeeklyScheduleUnspecified(item) ? 'text-amber-700' : 'text-blue-800'}`}>
                  {isWeeklyScheduleUnspecified(item)
                    ? t('medications.scheduleNeeded')
                    : `${t('medications.dosingDays')}: ${formatScheduledWeekdays(item, i18n.resolvedLanguage || i18n.language)}`}
                </p>
              )}

              {item.start_date && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{t('medications.started')}: {new Date(item.start_date).toLocaleDateString()}</span>
                </div>
              )}

              {item.refills_remaining !== null && item.refills_remaining !== undefined && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <AlertCircle className="w-4 h-4" />
                  <span>{item.refills_remaining} {t('medications.refillsRemaining', 'refills remaining')}</span>
                </div>
              )}

              {item.notes && (
                <div className="mt-2 p-3 bg-teal-100/60 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">{t('medications.notes', 'Notes')}:</span> {item.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (medications.length === 0 && supplements.length === 0 && peptides.length === 0) {
    return (
      <div className="text-center py-12">
        <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">{t('medications.noCategoryItems', 'No Medications, Supplements or Peptides Yet')}</h3>
        <p className="text-gray-500 mb-6">
          {t('medications.noCategoryItemsDesc', 'Add your current medications, supplements or peptides to track them.')}
        </p>
        <button
          onClick={onAddMedication}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg hover:shadow-lg transition-all"
        >
          {t('medications.addFirstItem', 'Add Your First Item')}
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Medications Section */}
      {medications.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <Pill className="w-6 h-6 text-blue-600" />
                {t('medications.currentMedications')}
              </h2>
              <p className="text-gray-600 mt-1">{medications.length} {t('medications.activeMedication', 'active medication')}{medications.length !== 1 ? t('medications.plural', 's') : ''}</p>
            </div>
          </div>

          <div className="space-y-4">
            {medications.map((med) => renderItem(med))}
          </div>
        </div>
      )}

      {/* Supplements Section */}
      {supplements.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <Leaf className="w-6 h-6 text-green-600" />
                {t('medications.supplementsVitamins')}
              </h2>
              <p className="text-gray-600 mt-1">{supplements.length} {t('medications.activeSupplement', 'active supplement')}{supplements.length !== 1 ? t('medications.plural', 's') : ''}</p>
            </div>
          </div>

          <div className="space-y-4">
            {supplements.map((supp) => renderItem(supp))}
          </div>
        </div>
      )}
      {peptides.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-4">
            <Pill className="w-6 h-6 text-purple-600" />
            {t('medications.currentPeptides', 'Current Peptides')} ({peptides.length})
          </h2>
          <div className="space-y-4">{peptides.map(item => renderItem(item))}</div>
        </div>
      )}
    </div>
  )
}
