// Category is organizational only: it never implies a route, dose or clinical safety.
export const MEDICATION_CATEGORIES = ['medication', 'supplement', 'peptide']
export const MEDICATION_CATEGORY_LABEL_KEYS = {
  medication: 'medications.categoryMedication',
  supplement: 'medications.categorySupplement',
  peptide: 'medications.categoryPeptide'
}

export function getMedicationCategory(item) {
  if (MEDICATION_CATEGORIES.includes(item?.category)) return item.category
  // Old entries and older clients have only a boolean (sometimes NULL).
  return item?.is_supplement === true ? 'supplement' : 'medication'
}

export function medicationCategoryFields(category = 'medication') {
  if (!MEDICATION_CATEGORIES.includes(category)) throw new TypeError('Choose one valid medication category.')
  return { category, is_supplement: category === 'supplement' }
}

export function groupMedicationsByCategory(items = []) {
  const groups = { medication: [], supplement: [], peptide: [] }
  for (const item of items) groups[getMedicationCategory(item)].push(item)
  return groups
}
