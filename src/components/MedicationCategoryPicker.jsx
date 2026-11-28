import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import { MEDICATION_CATEGORIES, MEDICATION_CATEGORY_LABEL_KEYS } from '../lib/medicationCategory'

const fallbackLabels = { medication: 'Medication', supplement: 'Supplement/Vitamin', peptide: 'Peptide' }

export default function MedicationCategoryPicker({ value = 'medication', onChange }) {
  const { t } = useTranslation()
  const name = useId()
  return (
    <fieldset className="md:col-span-2">
      <legend className="text-sm font-medium text-gray-700 mb-2">{t('medications.category', 'Category')}</legend>
      <div className="flex flex-wrap gap-3">
        {MEDICATION_CATEGORIES.map(category => (
          <label key={category} className="flex items-center gap-2 cursor-pointer rounded-lg border border-teal-200 px-3 py-2">
            <span className="relative flex items-center justify-center">
              <input
                type="radio"
                name={name}
                value={category}
                checked={value === category}
                onChange={() => onChange(category)}
                className="appearance-none w-5 h-5 rounded border border-gray-400 checked:bg-teal-600 checked:border-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              />
              {value === category && <Check aria-hidden="true" className="absolute w-4 h-4 text-white pointer-events-none" />}
            </span>
            <span className="text-sm font-medium text-gray-700">{t(MEDICATION_CATEGORY_LABEL_KEYS[category], fallbackLabels[category])}</span>
          </label>
        ))}
      </div>
      <p className="mt-1 text-xs text-gray-500">{t('medications.chooseCategory', 'Choose one category for this entry.')}</p>
    </fieldset>
  )
}
