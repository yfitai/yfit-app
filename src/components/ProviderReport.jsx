import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { supabase, getUserProfile } from '../lib/supabase'
import { FileText, Printer, Download, Plus, User, Trash2 } from 'lucide-react'
import { jsPDF } from 'jspdf'
import { getMedicationIngredientLines } from '../lib/medicationIngredients'
import { formatScheduledWeekdays, isWeeklyScheduleUnspecified } from '../lib/medicationSchedule'
import { groupMedicationsByCategory } from '../lib/medicationCategory'

export default function ProviderReport({ user }) {
  const { t, i18n } = useTranslation()
  const [medications, setMedications] = useState([])
  const [supplements, setSupplements] = useState([])
  const [allergies, setAllergies] = useState([])
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)
  const [showProviderForm, setShowProviderForm] = useState(false)
  const [profile, setProfile] = useState(null)
  const [selectedProviderId, setSelectedProviderId] = useState('')
  const [pdfGenerating, setPdfGenerating] = useState(false)
  const reportRef = useRef(null)

  const [providerForm, setProviderForm] = useState({
    name: '',
    specialty: '',
    phone: '',
    email: '',
    address: ''
  })
  const [peptides, setPeptides] = useState([])

  useEffect(() => {
    loadData()
  }, [user])

  const loadData = async () => {
    setLoading(true)
    try {
      const profileData = await getUserProfile(user.id)
      setProfile(profileData)
      await Promise.all([
        loadMedicationGroups(),
        loadAllergies(),
        loadProviders()
      ])
    } finally {
      setLoading(false)
    }
  }

  const loadMedicationGroups = async () => {
    try {
      // One unfiltered active-row query preserves legacy NULL flags and lets an
      // explicit category override the old supplement flag without duplication.
      const [activeRows, legacySupplements] = await Promise.all([
        supabase.from('user_medications')
          .select(`*, medication:medications(*)`)
          .eq('user_id', user.id)
          .eq('is_active', true)
          .order('created_at'),
        supabase.from('user_supplements')
          .select(`*, supplement:vitamins_supplements(*)`)
          .eq('user_id', user.id)
          .eq('is_active', true)
          .order('created_at')
      ])
      if (activeRows.error) throw activeRows.error
      if (legacySupplements.error) throw legacySupplements.error

      const groups = groupMedicationsByCategory(activeRows.data || [])
      setMedications(groups.medication)
      setPeptides(groups.peptide)
      setSupplements([
        ...(legacySupplements.data || []),
        ...groups.supplement.map(item => ({
          ...item,
          supplement: item.medication || null,
          custom_name: item.custom_name || item.medication?.name || 'Unknown Supplement'
        }))
      ])
    } catch (error) {
      console.error('Error loading medication groups:', error)
    }
  }

  const loadAllergies = async () => {
    try {
      const { data, error } = await supabase
        .from('user_allergies')
        .select('*')
        .eq('user_id', user.id)
        .order('allergen')

      if (error) throw error
      setAllergies(data || [])
    } catch (error) {
      console.error('Error loading allergies:', error)
    }
  }

  const loadProviders = async () => {
    try {
      const { data, error } = await supabase
        .from('medical_providers')
        .select('*')
        .eq('user_id', user.id)
        .order('name')

      if (error) throw error
      setProviders(data || [])
    } catch (error) {
      console.error('Error loading providers:', error)
    }
  }

  const handleAddProvider = async () => {
    if (!providerForm.name) {
      alert('Please enter provider name')
      return
    }

    try {
      let providerName = providerForm.name.trim()
      if (!providerName.toLowerCase().startsWith('dr.') && !providerName.toLowerCase().startsWith('dr ')) {
        providerName = 'Dr. ' + providerName
      }

      const { error } = await supabase
        .from('medical_providers')
        .insert({ user_id: user.id, ...providerForm, name: providerName })

      if (error) throw error

      alert('Provider added successfully!')
      setShowProviderForm(false)
      setProviderForm({ name: '', specialty: '', phone: '', email: '', address: '' })
      loadProviders()
    } catch (error) {
      console.error('Error adding provider:', error)
      alert('Failed to add provider')
    }
  }

  const handleDeleteProvider = async (providerId) => {
    if (!confirm('Are you sure you want to delete this provider?')) return

    try {
      const { error } = await supabase
        .from('medical_providers')
        .delete()
        .eq('id', providerId)
        .eq('user_id', user.id)

      if (error) throw error
      alert('Provider deleted successfully!')
      loadProviders()
    } catch (error) {
      console.error('Error deleting provider:', error)
      alert('Failed to delete provider')
    }
  }

  // ── PDF Generation (web-safe, no Capacitor dependency) ──────────────────────
  const handleDownloadPDF = async () => {
    setPdfGenerating(true)
    try {
      const doc = new jsPDF({ unit: 'mm', format: 'a4' })
      const pageW = doc.internal.pageSize.getWidth()
      const pageH = doc.internal.pageSize.getHeight()
      const margin = 20
      const contentW = pageW - margin * 2
      let y = margin

      const patientName =
        profile?.full_name ||
        (`${user?.user_metadata?.first_name || ''} ${user?.user_metadata?.last_name || ''}`).trim() ||
        user.email

      const selectedProvider = providers.find(p => p.id === selectedProviderId)
      const dateStr = new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
      })

      // ── Header bar ──
      doc.setFillColor(37, 99, 235) // blue-600
      doc.rect(0, 0, pageW, 14, 'F')
      doc.setFontSize(9)
      doc.setTextColor(255, 255, 255)
      doc.text('YFIT AI — Health & Fitness Tracker', margin, 9)
      doc.text('Confidential Medical Document', pageW - margin, 9, { align: 'right' })
      y = 24

      // ── Title ──
      doc.setTextColor(17, 24, 39)
      doc.setFontSize(22)
      doc.setFont(undefined, 'bold')
      doc.text('Medication List', margin, y)
      y += 8

      // ── Patient info row ──
      doc.setFontSize(10)
      doc.setFont(undefined, 'normal')
      doc.setTextColor(75, 85, 99)
      doc.text(`Patient: `, margin, y)
      doc.setTextColor(17, 24, 39)
      doc.setFont(undefined, 'bold')
      doc.text(patientName, margin + 18, y)
      doc.setFont(undefined, 'normal')
      doc.setTextColor(75, 85, 99)
      doc.text(`Date: ${dateStr}`, pageW - margin, y, { align: 'right' })
      y += 6

      if (selectedProvider) {
        doc.setTextColor(75, 85, 99)
        doc.text('Prepared for: ', margin, y)
        doc.setTextColor(17, 24, 39)
        doc.setFont(undefined, 'bold')
        doc.text(
          `${selectedProvider.name}${selectedProvider.specialty ? ', ' + selectedProvider.specialty : ''}`,
          margin + 26,
          y
        )
        doc.setFont(undefined, 'normal')
        y += 6
      }

      // Divider
      doc.setDrawColor(209, 213, 219)
      doc.setLineWidth(0.4)
      doc.line(margin, y, pageW - margin, y)
      y += 8

      const checkPage = (needed = 12) => {
        if (y + needed > pageH - 15) {
          doc.addPage()
          y = margin
        }
      }

      const writeWrappedLines = (lines, x, lineHeight = 4) => {
        lines.forEach(line => {
          checkPage(lineHeight + 1)
          doc.text(line, x, y)
          y += lineHeight
        })
      }

      const reserveParentGroup = (needed) => {
        // Keep ordinary compound products together. Oversized user-entered
        // groups still paginate line-by-line instead of running off the page.
        checkPage(needed <= pageH - margin - 15 ? needed : 20)
      }

      const sectionHeader = (title, r, g, b) => {
        checkPage(14)
        doc.setFillColor(r, g, b)
        doc.rect(margin, y - 4, contentW, 8, 'F')
        doc.setFontSize(11)
        doc.setFont(undefined, 'bold')
        doc.setTextColor(255, 255, 255)
        doc.text(title, margin + 3, y + 1)
        doc.setFont(undefined, 'normal')
        doc.setTextColor(17, 24, 39)
        y += 10
      }

      // ── Allergies ──
      if (allergies.length > 0) {
        sectionHeader('⚠  ALLERGIES', 185, 28, 28)
        allergies.forEach((allergy, i) => {
          checkPage(12)
          doc.setFontSize(10)
          doc.setFont(undefined, 'bold')
          doc.setTextColor(185, 28, 28)
          doc.text(`${i + 1}. ${allergy.allergen} (${allergy.severity || 'Unknown'})`, margin + 4, y)
          doc.setFont(undefined, 'normal')
          doc.setTextColor(17, 24, 39)
          y += 5
          if (allergy.reaction) {
            checkPage(6)
            doc.setFontSize(9)
            doc.setTextColor(75, 85, 99)
            doc.text(`   Reaction: ${allergy.reaction}`, margin + 4, y)
            doc.setTextColor(17, 24, 39)
            y += 5
          }
          y += 2
        })
        y += 4
      }

      // Medications and peptides share literal parent/ingredient rendering, but
      // are separate sections; no dose conversion or catalog inference occurs.
      const writeMedicationSection = (items, title, color) => {
        if (items.length === 0) return
        sectionHeader(title, ...color)
        items.forEach((med, i) => {
          const medName = med.medication?.name || med.custom_name || 'Unknown Medication'
          const dosage = med.dosage || 'N/A'
          const frequency = med.frequency || 'N/A'
          const route = med.route || ''
          const started = med.start_date
            ? new Date(med.start_date).toLocaleDateString()
            : 'N/A'

          doc.setFontSize(11)
          doc.setFont(undefined, 'bold')
          const nameLines = doc.splitTextToSize(`${i + 1}. ${medName}`, contentW - 12)
          doc.setFontSize(9)
          doc.setFont(undefined, 'normal')
          const ingredientLines = getMedicationIngredientLines(med)
            .flatMap(line => doc.splitTextToSize(`- ${line}`, contentW - 18))
          const genericLines = med.medication?.generic_name && med.medication.name !== med.medication.generic_name
            ? doc.splitTextToSize(`Generic: ${med.medication.generic_name}`, contentW - 12)
            : []
          const details = [
            `Dosage: ${dosage}`,
            route ? `Route: ${route}` : null,
            `Frequency: ${frequency}`,
            `Started: ${started}`,
          ].filter(Boolean).join('   |   ')
          const detailLines = doc.splitTextToSize(details, contentW - 12)
          const weekdays = formatScheduledWeekdays(med, 'en')
          const weekdayLines = weekdays || isWeeklyScheduleUnspecified(med)
            ? doc.splitTextToSize(`Dosing days: ${weekdays || 'Not specified — choose dosing days'}`, contentW - 12)
            : []
          const providerLines = med.prescriber_name
            ? doc.splitTextToSize(`Prescribed by: ${med.prescriber_name}`, contentW - 12)
            : []
          const noteLines = med.notes
            ? doc.splitTextToSize(`Notes: ${med.notes}`, contentW - 12)
            : []
          reserveParentGroup(nameLines.length * 5 + (ingredientLines.length + genericLines.length + detailLines.length + weekdayLines.length + providerLines.length + noteLines.length) * 4 + 6)
          // Left accent bar
          doc.setFillColor(...color)
          doc.rect(margin, y - 3, 2, 14, 'F')

          doc.setFontSize(11)
          doc.setFont(undefined, 'bold')
          doc.setTextColor(17, 24, 39)
          writeWrappedLines(nameLines, margin + 6, 5)

          doc.setFontSize(9)
          doc.setFont(undefined, 'normal')
          doc.setTextColor(75, 85, 99)
          writeWrappedLines(ingredientLines, margin + 12)

          if (genericLines.length > 0) {
            doc.setFontSize(9)
            doc.setFont(undefined, 'italic')
            doc.setTextColor(107, 114, 128)
            writeWrappedLines(genericLines, margin + 6)
            doc.setFont(undefined, 'normal')
            doc.setTextColor(17, 24, 39)
          }

          doc.setFontSize(9)
          doc.setFont(undefined, 'normal')
          doc.setTextColor(75, 85, 99)
          writeWrappedLines(detailLines, margin + 6)
          writeWrappedLines(weekdayLines, margin + 6)
          writeWrappedLines(providerLines, margin + 6)
          writeWrappedLines(noteLines, margin + 6)
          doc.setTextColor(17, 24, 39)
          y += 6
        })
        y += 2
      }

      // ── Medications ──
      writeMedicationSection(medications, t('medications.currentMedications', 'Current Medications'), [37, 99, 235])
      if (medications.length === 0) {
        checkPage(10)
        doc.setFontSize(10)
        doc.setTextColor(107, 114, 128)
        doc.text('No current medications on file.', margin + 4, y)
        doc.setTextColor(17, 24, 39)
        y += 10
      }

      // ── Peptides ──
      writeMedicationSection(peptides, t('medications.currentPeptides', 'Current Peptides'), [124, 58, 237])

      // ── Supplements ──
      if (supplements.length > 0) {
        sectionHeader('Supplements & Vitamins', 5, 150, 105)
        supplements.forEach((sup, i) => {
          const supName = sup.supplement?.name || sup.custom_name || 'Unknown Supplement'
          const dosage = sup.dosage || 'N/A'
          const frequency = sup.frequency || 'N/A'
          const started = sup.start_date
            ? new Date(sup.start_date).toLocaleDateString()
            : 'N/A'

          doc.setFontSize(11)
          doc.setFont(undefined, 'bold')
          const nameLines = doc.splitTextToSize(`${i + 1}. ${supName}`, contentW - 12)
          doc.setFontSize(9)
          doc.setFont(undefined, 'normal')
          const ingredientLines = getMedicationIngredientLines(sup)
            .flatMap(line => doc.splitTextToSize(`- ${line}`, contentW - 18))
          const detailLines = doc.splitTextToSize(
            `Dosage: ${dosage}   |   Frequency: ${frequency}   |   Started: ${started}`,
            contentW - 12
          )
          const weekdays = formatScheduledWeekdays(sup, 'en')
          const weekdayLines = weekdays || isWeeklyScheduleUnspecified(sup)
            ? doc.splitTextToSize(`Dosing days: ${weekdays || 'Not specified — choose dosing days'}`, contentW - 12)
            : []
          reserveParentGroup(nameLines.length * 5 + (ingredientLines.length + detailLines.length + weekdayLines.length) * 4 + 5)
          doc.setFillColor(5, 150, 105)
          doc.rect(margin, y - 3, 2, 10, 'F')

          doc.setFontSize(11)
          doc.setFont(undefined, 'bold')
          doc.setTextColor(17, 24, 39)
          writeWrappedLines(nameLines, margin + 6, 5)

          doc.setFontSize(9)
          doc.setFont(undefined, 'normal')
          doc.setTextColor(75, 85, 99)
          writeWrappedLines(ingredientLines, margin + 12)
          writeWrappedLines(detailLines, margin + 6)
          writeWrappedLines(weekdayLines, margin + 6)
          doc.setTextColor(17, 24, 39)
          y += 3
        })
      }

      // ── Footer ──
      const totalPages = doc.internal.getNumberOfPages()
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i)
        doc.setFillColor(243, 244, 246)
        doc.rect(0, pageH - 12, pageW, 12, 'F')
        doc.setFontSize(8)
        doc.setTextColor(107, 114, 128)
        doc.text(
          'Generated by YFIT AI — Please review this list with your healthcare provider',
          margin,
          pageH - 5
        )
        doc.text(`Page ${i} of ${totalPages}`, pageW - margin, pageH - 5, { align: 'right' })
      }

      // ── Save ──
      const fileName = `Medication_Report_${new Date().toISOString().split('T')[0]}.pdf`
      doc.save(fileName)
    } catch (error) {
      console.error('PDF Error:', error)
      alert(`Failed to generate PDF: ${error.message}`)
    } finally {
      setPdfGenerating(false)
    }
  }

  // ── Print: pure CSS @media print approach ─────────────────────────────────
  // @media print in App.css hides nav and .no-print elements.
  // #provider-report-print stays visible. No DOM manipulation needed.
  const handlePrint = () => {
    window.print()
  }


  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const patientName =
    profile?.full_name ||
    (`${user?.user_metadata?.first_name || ''} ${user?.user_metadata?.last_name || ''}`).trim() ||
    user.email

  const selectedProvider = providers.find(p => p.id === selectedProviderId)

  return (
    <div>
      {/* Action Bar — hidden when printing */}
      <div className="print:hidden flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{t('medications.providerReport')}</h2>
          <p className="text-gray-600 mt-1">
            {t('medications.providerReportDesc', 'Generate a medication list to share with healthcare providers')}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all"
          >
            <Printer className="w-4 h-4" />
            {t('common.print', 'Print')}
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={pdfGenerating}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {pdfGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                {t('common.generating', 'Generating…')}
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                {t('medications.downloadPDF', 'Download PDF')}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Provider selector — hidden when printing */}
      {providers.length > 0 && (
        <div className="print:hidden mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('medications.addressedTo')}</label>
          <select
            value={selectedProviderId}
            onChange={(e) => setSelectedProviderId(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option value="">{t('medications.selectProvider', '— Select a provider —')}</option>
            {providers.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}{p.specialty ? ` (${p.specialty})` : ''}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* ── Printable / PDF Report ── */}
      <div
        ref={reportRef}
        id="provider-report-print"
        className="bg-white border border-gray-300 rounded-lg p-8"
      >
        {/* Header */}
        <div className="mb-8 pb-6 border-b-2 border-gray-300">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('medications.medicationList', 'Medication List')}</h1>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <p className="text-sm text-gray-600">{t('medications.patient')}</p>
              <p className="font-medium text-gray-900">{patientName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">{t('medications.dateGenerated')}</p>
              <p className="font-medium text-gray-900">
                {new Date().toLocaleDateString('en-US', {
                  year: 'numeric', month: 'long', day: 'numeric'
                })}
              </p>
            </div>
            {selectedProvider && (
              <div className="col-span-2">
                <p className="text-sm text-gray-600">{t('medications.preparedFor')}</p>
                <p className="font-medium text-gray-900">
                  {selectedProvider.name}{selectedProvider.specialty ? `, ${selectedProvider.specialty}` : ''}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Allergies */}
        {allergies.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-red-700 mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              ALLERGIES
            </h2>
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
              {allergies.map((allergy, index) => (
                <div key={index} className="mb-2 last:mb-0">
                  <p className="font-semibold text-red-900">
                    {allergy.allergen}
                    <span className="ml-2 text-sm font-normal">({allergy.severity})</span>
                  </p>
                  {allergy.reaction && (
                    <p className="text-sm text-red-700 mt-1">{t('medications.reaction')}: {allergy.reaction}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Distinct medication and peptide groups; each parent keeps its details. */}
        {[
          { category: 'medication', items: medications, heading: t('medications.currentMedications', 'Current Medications'), accent: 'border-blue-500' },
          { category: 'peptide', items: peptides, heading: t('medications.currentPeptides', 'Current Peptides'), accent: 'border-violet-500' }
        ].map(({ category, items, heading, accent }) => items.length > 0 ? (
          <section key={category} className="mb-8" aria-label={heading}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">{heading}</h2>
            <div className="space-y-4">
              {items.map((med, index) => (
                <div key={med.id || index} className={`border-l-4 ${accent} pl-4 py-2`} style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}>
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {med.medication?.name || med.custom_name}
                  </h3>
                  {getMedicationIngredientLines(med).length > 0 && (
                    <ul className="mt-1 pl-5 list-disc space-y-1 text-sm text-gray-700" aria-label={t('medications.ingredients', 'Ingredients')}>
                      {getMedicationIngredientLines(med).map((line, ingredientIndex) => (
                        <li key={ingredientIndex} className="break-words">{line}</li>
                      ))}
                    </ul>
                  )}
                  {med.medication?.generic_name &&
                    med.medication.name !== med.medication.generic_name && (
                    <p className="text-sm text-gray-600 italic">
                      {t('medications.generic', 'Generic')}: {med.medication.generic_name}
                    </p>
                  )}
                  <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-gray-600">{t('medications.dosage')}:</span>
                      <span className="font-medium break-words">{med.dosage}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-600">{t('medications.frequency')}:</span>
                      <span className="font-medium break-words">{med.frequency}</span>
                    </div>
                    {(formatScheduledWeekdays(med, i18n.resolvedLanguage || i18n.language) || isWeeklyScheduleUnspecified(med)) && (
                      <div className="flex flex-col">
                        <span className="text-gray-600">{t('medications.dosingDays', 'Dosing days')}:</span>
                        <span className="font-medium break-words">
                          {formatScheduledWeekdays(med, i18n.resolvedLanguage || i18n.language) || t('medications.scheduleNeeded', 'Choose dosing days')}
                        </span>
                      </div>
                    )}
                    {med.route && (
                      <div className="flex flex-col">
                        <span className="text-gray-600">{t('medications.route')}:</span>
                        <span className="font-medium break-words">{med.route}</span>
                      </div>
                    )}
                    {med.start_date && (
                      <div className="flex flex-col">
                        <span className="text-gray-600">{t('medications.started')}:</span>
                        <span className="font-medium">
                          {new Date(med.start_date).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                  {med.prescriber_name && (
                    <p className="text-sm text-gray-600 mt-2 break-words">
                      {t('medications.prescribedBy', 'Prescribed by')}: {med.prescriber_name}
                    </p>
                  )}
                  {med.notes && (
                    <p className="text-sm text-gray-700 mt-2 bg-gray-50 p-2 rounded break-words">
                      <span className="font-medium">{t('medications.notes', 'Notes')}:</span> {med.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        ) : category === 'medication' ? (
          <section key={category} className="mb-8" aria-label={heading}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 italic">{t('medications.noMedications')}</p>
          </section>
        ) : null)}

        {/* Supplements */}
        {supplements.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{t('medications.supplementsVitamins')}</h2>
            <div className="space-y-3">
              {supplements.map((supp, index) => (
                <div key={index} className="border-l-4 border-green-500 pl-4 py-2" style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}>
                  <h3 className="font-semibold text-gray-900">
                    {supp.supplement?.name || supp.custom_name}
                  </h3>
                  {getMedicationIngredientLines(supp).length > 0 && (
                    <ul className="mt-1 pl-5 list-disc space-y-1 text-sm text-gray-700" aria-label={t('medications.ingredients', 'Ingredients')}>
                      {getMedicationIngredientLines(supp).map((line, ingredientIndex) => (
                        <li key={ingredientIndex} className="break-words">{line}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-gray-600">{t('medications.dosage')}:</span>
                      <span className="font-medium break-words">{supp.dosage}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-600">{t('medications.frequency')}:</span>
                      <span className="font-medium break-words">{supp.frequency}</span>
                    </div>
                    {(formatScheduledWeekdays(supp, i18n.resolvedLanguage || i18n.language) || isWeeklyScheduleUnspecified(supp)) && (
                      <div className="flex flex-col">
                        <span className="text-gray-600">{t('medications.dosingDays', 'Dosing days')}:</span>
                        <span className="font-medium break-words">
                          {formatScheduledWeekdays(supp, i18n.resolvedLanguage || i18n.language) || t('medications.scheduleNeeded', 'Choose dosing days')}
                        </span>
                      </div>
                    )}
                    {supp.start_date && (
                      <div className="flex flex-col">
                        <span className="text-gray-600">{t('medications.started')}:</span>
                        <span className="font-medium">
                          {new Date(supp.start_date).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pt-6 border-t-2 border-gray-300 text-center text-sm text-gray-600">
          <p>{t('medications.reportGeneratedBy', 'This medication list was generated by YFIT AI - Health & Fitness Tracker')}</p>
          <p className="mt-1">{t('medications.reviewWithProvider', 'Please review this list with your healthcare provider')}</p>
        </div>
      </div>

      {/* Healthcare Providers Section — hidden when printing */}
      <div className="print:hidden mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">{t('medications.myHealthcareProviders', 'My Healthcare Providers')}</h3>
          <button
            onClick={() => setShowProviderForm(!showProviderForm)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
          >
            <Plus className="w-4 h-4" />
            {t('medications.addProvider', 'Add Provider')}
          </button>
        </div>

        {showProviderForm && (
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-6">
            <h4 className="font-semibold text-gray-900 mb-4">{t('medications.addNewProvider', 'Add New Provider')}</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('medications.providerName', 'Provider Name')} *
                </label>
                <input
                  type="text"
                  value={providerForm.name}
                  onChange={(e) => setProviderForm({...providerForm, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Smith (Dr. will be added automatically)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('medications.specialty', 'Specialty')}</label>
                <input
                  type="text"
                  value={providerForm.specialty}
                  onChange={(e) => setProviderForm({...providerForm, specialty: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Cardiologist"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('common.phone', 'Phone')}</label>
                <input
                  type="tel"
                  value={providerForm.phone}
                  onChange={(e) => setProviderForm({...providerForm, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('common.email', 'Email')}</label>
                <input
                  type="email"
                  value={providerForm.email}
                  onChange={(e) => setProviderForm({...providerForm, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="doctor@clinic.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('common.address', 'Address')}</label>
                <textarea
                  value={providerForm.address}
                  onChange={(e) => setProviderForm({...providerForm, address: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="2"
                  placeholder="123 Medical Center Dr, City, State 12345"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddProvider}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                >
                  {t('medications.saveProvider', 'Save Provider')}
                </button>
                <button
                  onClick={() => setShowProviderForm(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all"
                >
                  {t('common.cancel')}
                </button>
              </div>
            </div>
          </div>
        )}

        {providers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {providers.map((provider, index) => (
              <div key={provider.id || index} className="bg-white border border-gray-300 rounded-lg p-4 relative">
                <button
                  onClick={() => handleDeleteProvider(provider.id)}
                  className="absolute top-2 right-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  title="Delete provider"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex items-start gap-3 pr-8">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{provider.name}</h4>
                    {provider.specialty && (
                      <p className="text-sm text-gray-600">{provider.specialty}</p>
                    )}
                    {provider.phone && (
                      <p className="text-sm text-gray-600 mt-1">{provider.phone}</p>
                    )}
                    {provider.email && (
                      <p className="text-sm text-gray-600">{provider.email}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">{t('medications.noProvidersYet', 'No providers added yet')}</p>
        )}
      </div>
    </div>
  )
}
