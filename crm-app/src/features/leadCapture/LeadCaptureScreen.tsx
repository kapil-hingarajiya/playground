import { useMemo, useRef, useState } from 'react'
import { Checkbox, CheckboxGroup, Select, TextArea, TextInput } from '../../components/form/Fields'
import { FormSection } from '../../components/form/FormSection'
import { ContactCard } from './ContactCard'
import { createContact, createInitialValues } from './initialValues'
import {
  ADL_SUPPORT,
  BUDGET_RANGES,
  CARE_TYPES,
  COGNITIVE_STATUSES,
  COMMUNITIES,
  CONDITIONS,
  COUNSELORS,
  EXISTING_LEADS,
  GENDERS,
  INQUIRY_CHANNELS,
  LANGUAGES,
  LEAD_SOURCES,
  LEAD_STATUSES,
  LIVING_SITUATIONS,
  MARITAL_STATUSES,
  MOBILITY_LEVELS,
  MOVE_IN_TIMEFRAMES,
  NEXT_ACTIONS,
  PAYMENT_SOURCES,
  PIPELINE_STAGES,
  UNIT_PREFERENCES,
  URGENCY_LEVELS,
  US_STATES,
  YES_NO_UNKNOWN,
} from './options'
import type { FamilyContact, LeadFormErrors, LeadFormValues } from './types'
import { digitsOnly, scoreLead, validateLead } from './validation'

const REFERRAL_SOURCES = new Set([
  'Referral partner',
  'Hospital / SNF discharge planner',
  'Physician referral',
  'Placement agency / aggregator',
])

function ageFromDob(dob: string) {
  if (!dob) return null
  const birth = new Date(dob)
  if (Number.isNaN(birth.getTime())) return null
  const now = new Date()
  let age = now.getFullYear() - birth.getFullYear()
  const monthDelta = now.getMonth() - birth.getMonth()
  if (monthDelta < 0 || (monthDelta === 0 && now.getDate() < birth.getDate())) age -= 1
  return age >= 0 && age < 130 ? age : null
}

export function LeadCaptureScreen() {
  const [values, setValues] = useState<LeadFormValues>(createInitialValues)
  const [errors, setErrors] = useState<LeadFormErrors>({})
  const [savedLead, setSavedLead] = useState<{ id: string; values: LeadFormValues } | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  function setField<K extends keyof LeadFormValues>(field: K, value: LeadFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!(field in current)) return current
      const next = { ...current }
      delete next[field as string]
      return next
    })
  }

  function updateContact(index: number, patch: Partial<FamilyContact>) {
    setValues((current) => ({
      ...current,
      contacts: current.contacts.map((contact, position) =>
        position === index ? { ...contact, ...patch } : contact,
      ),
    }))
    setErrors((current) => {
      const next = { ...current }
      for (const key of Object.keys(patch)) delete next[`contacts.${index}.${key}`]
      return next
    })
  }

  const age = ageFromDob(values.dateOfBirth)
  const leadScore = useMemo(() => scoreLead(values), [values])

  const possibleDuplicates = useMemo(() => {
    const phone = digitsOnly(values.contacts[0]?.phone ?? '')
    const fullName = `${values.firstName} ${values.lastName}`.trim().toLowerCase()
    if (phone.length < 10 && fullName.length < 4) return []
    return EXISTING_LEADS.filter(
      (lead) =>
        (phone.length >= 10 && digitsOnly(lead.phone) === phone) ||
        (fullName.length >= 4 && lead.name.toLowerCase() === fullName),
    )
  }, [values.contacts, values.firstName, values.lastName])

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const nextErrors = validateLead(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], .border-red-400')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
      return
    }

    setSavedLead({ id: `LEAD-${Math.floor(Math.random() * 90000 + 10000)}`, values })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleReset() {
    setValues(createInitialValues())
    setErrors({})
    setSavedLead(null)
  }

  const errorCount = Object.keys(errors).length

  return (
    <div className="min-h-screen bg-slate-100 pb-28">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <nav className="text-xs text-slate-500">
            Resident Acquisition <span className="mx-1">/</span> Leads <span className="mx-1">/</span>
            <span className="font-medium text-slate-700">New lead</span>
          </nav>
          <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold text-slate-900">Lead Capture</h1>
              <p className="text-sm text-slate-500">
                Manual intake for walk-ins, phone inquiries, and referrals.
              </p>
            </div>
            <div className="text-right text-xs text-slate-500">
              <div>
                Captured by <span className="font-medium text-slate-700">{values.capturedBy}</span>
              </div>
              <div>
                {values.inquiryDate} at {values.inquiryTime}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-6">
        {savedLead && (
          <div className="mb-6 rounded-xl border border-teal-200 bg-teal-50 p-5">
            <h2 className="text-base font-semibold text-teal-900">
              {savedLead.id === 'DRAFT'
                ? 'Draft saved — this lead is not in the pipeline yet'
                : `Lead ${savedLead.id} saved to the pipeline`}
            </h2>
            <p className="mt-1 text-sm text-teal-800">
              {savedLead.values.firstName} {savedLead.values.lastName} · assigned to{' '}
              {savedLead.values.assignedTo} · stage {savedLead.values.pipelineStage}
              {savedLead.values.scheduleTourNow && savedLead.values.tourDate
                ? ` · tour on ${savedLead.values.tourDate} ${savedLead.values.tourTime}`
                : ''}
            </p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-md bg-teal-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-800"
              >
                Capture another lead
              </button>
              <button
                type="button"
                onClick={() => setSavedLead(null)}
                className="rounded-md border border-teal-300 bg-white px-3 py-1.5 text-sm font-medium text-teal-800 hover:bg-teal-100"
              >
                Keep editing
              </button>
            </div>
          </div>
        )}

        {errorCount > 0 && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {errorCount} field{errorCount === 1 ? '' : 's'} need attention before this lead can be saved.
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <FormSection
              step={1}
              title="Inquiry details"
              description="How, when, and where this inquiry arrived."
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextInput
                  id="inquiry-date"
                  label="Inquiry date"
                  type="date"
                  value={values.inquiryDate}
                  onChange={(value) => setField('inquiryDate', value)}
                  required
                  error={errors.inquiryDate}
                />
                <TextInput
                  id="inquiry-time"
                  label="Inquiry time"
                  type="time"
                  value={values.inquiryTime}
                  onChange={(value) => setField('inquiryTime', value)}
                />
                <Select
                  id="inquiry-channel"
                  label="Channel"
                  value={values.inquiryChannel}
                  options={INQUIRY_CHANNELS}
                  onChange={(value) => setField('inquiryChannel', value)}
                />
                <Select
                  id="lead-source"
                  label="Lead source"
                  value={values.leadSource}
                  options={LEAD_SOURCES}
                  onChange={(value) => setField('leadSource', value)}
                  required
                  error={errors.leadSource}
                />
                <TextInput
                  id="source-detail"
                  label="Source detail"
                  value={values.sourceDetail}
                  placeholder="Campaign, event name, or referring person"
                  onChange={(value) => setField('sourceDetail', value)}
                />
                <TextInput
                  id="referral-organization"
                  label="Referring organization"
                  value={values.referralOrganization}
                  placeholder="Hospital, agency, or partner"
                  onChange={(value) => setField('referralOrganization', value)}
                  disabled={!REFERRAL_SOURCES.has(values.leadSource)}
                  hint={
                    REFERRAL_SOURCES.has(values.leadSource)
                      ? undefined
                      : 'Enabled for referral-type sources.'
                  }
                />
                <Select
                  id="community"
                  label="Community of interest"
                  value={values.communityOfInterest}
                  options={COMMUNITIES}
                  onChange={(value) => setField('communityOfInterest', value)}
                  required
                  error={errors.communityOfInterest}
                />
                <Select
                  id="assigned-to"
                  label="Assign to counselor"
                  value={values.assignedTo}
                  options={COUNSELORS}
                  onChange={(value) => setField('assignedTo', value)}
                  hint="Leave unassigned to use routing rules."
                />
                <Select
                  id="urgency"
                  label="Urgency"
                  value={values.urgency}
                  options={URGENCY_LEVELS}
                  onChange={(value) => setField('urgency', value)}
                />
              </div>
              <TextArea
                id="inquiry-summary"
                label="What is the family asking for?"
                value={values.inquirySummary}
                onChange={(value) => setField('inquirySummary', value)}
                placeholder="Capture the caller's own words — situation, trigger event, and what prompted the call."
                className="mt-4"
              />
            </FormSection>

            <FormSection
              step={2}
              title="Prospective resident"
              description="Who the care is for. Only the last name is required at intake."
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <TextInput
                  id="first-name"
                  label="First name"
                  value={values.firstName}
                  onChange={(value) => setField('firstName', value)}
                />
                <TextInput
                  id="middle-name"
                  label="Middle name"
                  value={values.middleName}
                  onChange={(value) => setField('middleName', value)}
                />
                <TextInput
                  id="last-name"
                  label="Last name"
                  value={values.lastName}
                  onChange={(value) => setField('lastName', value)}
                  required
                  error={errors.lastName}
                />
                <TextInput
                  id="preferred-name"
                  label="Preferred name"
                  value={values.preferredName}
                  onChange={(value) => setField('preferredName', value)}
                />
                <TextInput
                  id="dob"
                  label="Date of birth"
                  type="date"
                  value={values.dateOfBirth}
                  onChange={(value) => setField('dateOfBirth', value)}
                  hint={age === null ? undefined : `Age ${age}`}
                />
                <Select
                  id="gender"
                  label="Gender"
                  value={values.gender}
                  options={GENDERS}
                  onChange={(value) => setField('gender', value)}
                />
                <Select
                  id="marital-status"
                  label="Marital status"
                  value={values.maritalStatus}
                  options={MARITAL_STATUSES}
                  onChange={(value) => setField('maritalStatus', value)}
                />
                <Select
                  id="language"
                  label="Preferred language"
                  value={values.preferredLanguage}
                  options={LANGUAGES}
                  onChange={(value) => setField('preferredLanguage', value)}
                />
                <Select
                  id="veteran"
                  label="Veteran or surviving spouse"
                  value={values.isVeteran}
                  options={YES_NO_UNKNOWN}
                  onChange={(value) => setField('isVeteran', value)}
                  hint="Drives VA benefit eligibility."
                />
                <Select
                  id="living-situation"
                  label="Current living situation"
                  value={values.currentLivingSituation}
                  options={LIVING_SITUATIONS}
                  onChange={(value) => setField('currentLivingSituation', value)}
                  className="sm:col-span-2"
                />
                <TextInput
                  id="current-provider"
                  label="Current care provider"
                  value={values.currentProvider}
                  placeholder="Home health agency, facility, or none"
                  onChange={(value) => setField('currentProvider', value)}
                />
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <TextInput
                  id="street"
                  label="Current street address"
                  value={values.street}
                  onChange={(value) => setField('street', value)}
                  className="lg:col-span-2"
                />
                <TextInput
                  id="city"
                  label="City"
                  value={values.city}
                  onChange={(value) => setField('city', value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <Select
                    id="state"
                    label="State"
                    value={values.state}
                    options={US_STATES}
                    onChange={(value) => setField('state', value)}
                    placeholder="—"
                  />
                  <TextInput
                    id="zip"
                    label="ZIP"
                    value={values.zip}
                    onChange={(value) => setField('zip', value)}
                  />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <Checkbox
                  id="couple-placement"
                  label="Couple placement — spouse or partner is moving in too"
                  checked={values.couplePlacement}
                  onChange={(checked) => setField('couplePlacement', checked)}
                />
                {values.couplePlacement && (
                  <TextInput
                    id="spouse-name"
                    label="Spouse or partner name"
                    value={values.spouseName}
                    onChange={(value) => setField('spouseName', value)}
                    className="max-w-sm"
                  />
                )}
              </div>
            </FormSection>

            <FormSection
              step={3}
              title="Care needs"
              description="Enough detail to route the lead; the full clinical assessment happens later."
            >
              <div className="space-y-4">
                <CheckboxGroup
                  label="Care type of interest"
                  options={CARE_TYPES}
                  values={values.careTypes}
                  onChange={(next) => setField('careTypes', next)}
                  columns={3}
                  required
                  error={errors.careTypes}
                />
                <div className="grid gap-4 lg:grid-cols-2">
                  <CheckboxGroup
                    label="Reported conditions"
                    options={CONDITIONS}
                    values={values.conditions}
                    onChange={(next) => setField('conditions', next)}
                  />
                  <CheckboxGroup
                    label="Assistance needed with daily activities"
                    options={ADL_SUPPORT}
                    values={values.adlSupport}
                    onChange={(next) => setField('adlSupport', next)}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Select
                    id="mobility"
                    label="Mobility"
                    value={values.mobility}
                    options={MOBILITY_LEVELS}
                    onChange={(value) => setField('mobility', value)}
                  />
                  <Select
                    id="cognitive-status"
                    label="Cognitive status"
                    value={values.cognitiveStatus}
                    options={COGNITIVE_STATUSES}
                    onChange={(value) => setField('cognitiveStatus', value)}
                  />
                </div>
                <fieldset className="rounded-md border border-slate-300 bg-white p-3">
                  <legend className="px-1 text-sm font-medium text-slate-700">Risk flags</legend>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <Checkbox
                      id="fall-risk"
                      label="Fall risk"
                      checked={values.fallRisk}
                      onChange={(checked) => setField('fallRisk', checked)}
                    />
                    <Checkbox
                      id="wander-risk"
                      label="Wandering / elopement risk"
                      checked={values.wanderRisk}
                      onChange={(checked) => setField('wanderRisk', checked)}
                    />
                    <Checkbox
                      id="behavioral"
                      label="Behavioral concerns"
                      checked={values.behavioralConcerns}
                      onChange={(checked) => setField('behavioralConcerns', checked)}
                    />
                    <Checkbox
                      id="medication"
                      label="Medication management needed"
                      checked={values.medicationManagement}
                      onChange={(checked) => setField('medicationManagement', checked)}
                    />
                    <Checkbox
                      id="oxygen"
                      label="Oxygen use"
                      checked={values.oxygenUse}
                      onChange={(checked) => setField('oxygenUse', checked)}
                    />
                  </div>
                </fieldset>
                <TextInput
                  id="dietary"
                  label="Dietary needs"
                  value={values.dietaryNeeds}
                  placeholder="Diabetic, low sodium, pureed, religious restrictions…"
                  onChange={(value) => setField('dietaryNeeds', value)}
                />
                <TextArea
                  id="care-notes"
                  label="Care notes"
                  value={values.careNotes}
                  onChange={(value) => setField('careNotes', value)}
                  placeholder="Recent hospitalizations, caregiver burnout, physician recommendations…"
                />
              </div>
            </FormSection>

            <FormSection
              step={4}
              title="Financial qualification"
              description="Early signal on affordability and payer mix."
            >
              <div className="space-y-4">
                <CheckboxGroup
                  label="Expected payment sources"
                  options={PAYMENT_SOURCES}
                  values={values.paymentSources}
                  onChange={(next) => setField('paymentSources', next)}
                />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Select
                    id="budget"
                    label="Monthly budget"
                    value={values.monthlyBudget}
                    options={BUDGET_RANGES}
                    onChange={(value) => setField('monthlyBudget', value)}
                  />
                  <TextInput
                    id="financial-dm"
                    label="Financial decision maker"
                    value={values.financialDecisionMaker}
                    onChange={(value) => setField('financialDecisionMaker', value)}
                  />
                  <Select
                    id="poa"
                    label="Power of attorney in place"
                    value={values.hasPowerOfAttorney}
                    options={YES_NO_UNKNOWN}
                    onChange={(value) => setField('hasPowerOfAttorney', value)}
                  />
                </div>
                <TextArea
                  id="financial-notes"
                  label="Financial notes"
                  value={values.financialNotes}
                  onChange={(value) => setField('financialNotes', value)}
                  rows={2}
                  placeholder="Home sale pending, LTC policy details, Medicaid application status…"
                />
              </div>
            </FormSection>

            <FormSection
              step={5}
              title="Family contacts"
              description="The primary contact drives all follow-up. Add anyone else involved in the decision."
            >
              <div className="space-y-4">
                {values.contacts.map((contact, index) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    index={index}
                    errors={errors}
                    onChange={(patch) => updateContact(index, patch)}
                    onRemove={
                      index === 0
                        ? undefined
                        : () =>
                            setValues((current) => ({
                              ...current,
                              contacts: current.contacts.filter((item) => item.id !== contact.id),
                            }))
                    }
                  />
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setValues((current) => ({ ...current, contacts: [...current.contacts, createContact()] }))
                  }
                  className="rounded-md border border-dashed border-slate-400 px-4 py-2 text-sm font-medium text-slate-600 hover:border-teal-500 hover:text-teal-700"
                >
                  + Add another family contact
                </button>
              </div>
            </FormSection>

            <FormSection
              step={6}
              title="Timeline and preferences"
              description="What the family wants and when they need it."
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Select
                  id="timeframe"
                  label="Desired move-in timeframe"
                  value={values.moveInTimeframe}
                  options={MOVE_IN_TIMEFRAMES}
                  onChange={(value) => setField('moveInTimeframe', value)}
                />
                <TextInput
                  id="target-move-in"
                  label="Target move-in date"
                  type="date"
                  value={values.targetMoveInDate}
                  onChange={(value) => setField('targetMoveInDate', value)}
                />
                <Select
                  id="unit-preference"
                  label="Unit preference"
                  value={values.unitPreference}
                  options={UNIT_PREFERENCES}
                  onChange={(value) => setField('unitPreference', value)}
                />
                <TextInput
                  id="competitors"
                  label="Other communities being considered"
                  value={values.otherCommunitiesConsidered}
                  onChange={(value) => setField('otherCommunitiesConsidered', value)}
                  className="sm:col-span-2"
                />
                <div className="flex items-end pb-2">
                  <Checkbox
                    id="pets"
                    label="Bringing a pet"
                    checked={values.petsInvolved}
                    onChange={(checked) => setField('petsInvolved', checked)}
                  />
                </div>
              </div>
              <TextArea
                id="special-requests"
                label="Special requests"
                value={values.specialRequests}
                onChange={(value) => setField('specialRequests', value)}
                rows={2}
                placeholder="Ground floor, near spouse, religious services, cultural or language needs…"
                className="mt-4"
              />
            </FormSection>

            <FormSection
              step={7}
              title="Disposition and next step"
              description="Never save a lead without a next action and a date."
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Select
                  id="lead-status"
                  label="Lead status"
                  value={values.leadStatus}
                  options={LEAD_STATUSES}
                  onChange={(value) => setField('leadStatus', value)}
                />
                <Select
                  id="pipeline-stage"
                  label="Pipeline stage"
                  value={values.pipelineStage}
                  options={PIPELINE_STAGES}
                  onChange={(value) => setField('pipelineStage', value)}
                />
                <Select
                  id="next-action"
                  label="Next action"
                  value={values.nextAction}
                  options={NEXT_ACTIONS}
                  onChange={(value) => setField('nextAction', value)}
                />
                <TextInput
                  id="follow-up-date"
                  label="Follow-up date"
                  type="date"
                  value={values.nextFollowUpDate}
                  onChange={(value) => setField('nextFollowUpDate', value)}
                  error={errors.nextFollowUpDate}
                />
              </div>

              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
                <Checkbox
                  id="schedule-tour"
                  label="Schedule a tour now"
                  description="Creates a calendar event and moves the lead to Tour scheduled."
                  checked={values.scheduleTourNow}
                  onChange={(checked) => setField('scheduleTourNow', checked)}
                />
                {values.scheduleTourNow && (
                  <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:w-2/3">
                    <TextInput
                      id="tour-date"
                      label="Tour date"
                      type="date"
                      value={values.tourDate}
                      onChange={(value) => setField('tourDate', value)}
                      required
                      error={errors.tourDate}
                    />
                    <TextInput
                      id="tour-time"
                      label="Tour time"
                      type="time"
                      value={values.tourTime}
                      onChange={(value) => setField('tourTime', value)}
                    />
                  </div>
                )}
              </div>

              <fieldset className="mt-4 rounded-md border border-slate-300 bg-white p-3">
                <legend className="px-1 text-sm font-medium text-slate-700">Consent and privacy</legend>
                <div className="space-y-2">
                  <Checkbox
                    id="hipaa"
                    label="Privacy notice provided and verbal consent obtained"
                    description="Required before storing health-related details."
                    checked={values.hipaaAcknowledged}
                    onChange={(checked) => setField('hipaaAcknowledged', checked)}
                  />
                  {errors.hipaaAcknowledged && (
                    <p className="text-xs font-medium text-red-600">{errors.hipaaAcknowledged}</p>
                  )}
                  <Checkbox
                    id="marketing-consent"
                    label="Consent to marketing email and SMS"
                    checked={values.marketingConsent}
                    onChange={(checked) => setField('marketingConsent', checked)}
                  />
                  <Checkbox
                    id="do-not-call"
                    label="Do not call — written communication only"
                    checked={values.doNotCall}
                    onChange={(checked) => setField('doNotCall', checked)}
                  />
                </div>
              </fieldset>

              <TextArea
                id="internal-notes"
                label="Internal notes"
                value={values.internalNotes}
                onChange={(value) => setField('internalNotes', value)}
                rows={2}
                placeholder="Not visible to the family."
                className="mt-4"
              />
            </FormSection>
          </form>

          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-semibold text-slate-900">Lead score</h2>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-teal-700">{leadScore}</span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-teal-600" style={{ width: `${leadScore}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Weighted by urgency, move-in timeframe, payer source, and decision-maker contact.
              </p>
            </div>

            <div
              className={`rounded-xl border p-4 shadow-sm ${
                possibleDuplicates.length > 0
                  ? 'border-amber-300 bg-amber-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <h2 className="text-sm font-semibold text-slate-900">Duplicate check</h2>
              {possibleDuplicates.length === 0 ? (
                <p className="mt-1 text-xs text-slate-500">
                  No matching lead found on name or phone number.
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {possibleDuplicates.map((lead) => (
                    <li key={lead.phone} className="text-xs text-amber-900">
                      <span className="font-semibold">{lead.name}</span> — owned by {lead.owner}, created{' '}
                      {lead.createdAt}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-semibold text-slate-900">Required to save</h2>
              <ul className="mt-2 space-y-1 text-xs text-slate-600">
                {[
                  ['Inquiry date', Boolean(values.inquiryDate)],
                  ['Lead source', Boolean(values.leadSource)],
                  ['Community of interest', Boolean(values.communityOfInterest)],
                  ['Resident last name', Boolean(values.lastName.trim())],
                  ['Care type', values.careTypes.length > 0],
                  [
                    'Primary contact + phone or email',
                    Boolean(
                      (values.contacts[0]?.firstName.trim() || values.contacts[0]?.lastName.trim()) &&
                        values.contacts[0]?.relationship &&
                        (values.contacts[0]?.phone.trim() || values.contacts[0]?.email.trim()),
                    ),
                  ],
                  ['Privacy consent', values.hipaaAcknowledged],
                ].map(([label, done]) => (
                  <li key={label as string} className="flex items-center gap-2">
                    <span
                      className={`flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${
                        done ? 'bg-teal-600' : 'bg-slate-300'
                      }`}
                    >
                      {done ? '✓' : ''}
                    </span>
                    <span className={done ? 'text-slate-500 line-through' : ''}>{label as string}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <p className="text-xs text-slate-500">
            Fields marked <span className="text-red-500">*</span> are required. Everything else can be
            completed during follow-up.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Clear form
            </button>
            <button
              type="button"
              onClick={() => setSavedLead({ id: 'DRAFT', values })}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Save as draft
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
            >
              {values.scheduleTourNow ? 'Save lead & schedule tour' : 'Save lead'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
