import { Checkbox, Select, TextArea, TextInput } from '../../components/form/Fields'
import { CONTACT_METHODS, CONTACT_TIMES, PHONE_TYPES, RELATIONSHIPS, US_STATES } from './options'
import type { FamilyContact, LeadFormErrors } from './types'

type ContactCardProps = {
  contact: FamilyContact
  index: number
  errors: LeadFormErrors
  onChange: (patch: Partial<FamilyContact>) => void
  onRemove?: () => void
}

export function ContactCard({ contact, index, errors, onChange, onRemove }: ContactCardProps) {
  const isPrimary = index === 0
  const prefix = `contacts.${index}`
  const idFor = (field: string) => `contact-${index}-${field}`

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-800">
          {isPrimary ? 'Primary contact' : `Additional contact ${index}`}
          {isPrimary && (
            <span className="ml-2 rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800">
              Main point of contact
            </span>
          )}
        </h3>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-xs font-medium text-red-600 hover:text-red-700 hover:underline"
          >
            Remove
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <TextInput
          id={idFor('first-name')}
          label="First name"
          value={contact.firstName}
          onChange={(value) => onChange({ firstName: value })}
          required={isPrimary}
          error={errors[`${prefix}.firstName`]}
        />
        <TextInput
          id={idFor('last-name')}
          label="Last name"
          value={contact.lastName}
          onChange={(value) => onChange({ lastName: value })}
          required={isPrimary}
          error={errors[`${prefix}.lastName`]}
        />
        <Select
          id={idFor('relationship')}
          label="Relationship to resident"
          value={contact.relationship}
          options={RELATIONSHIPS}
          onChange={(value) => onChange({ relationship: value })}
          required={isPrimary}
          error={errors[`${prefix}.relationship`]}
        />
        <TextInput
          id={idFor('phone')}
          label="Primary phone"
          type="tel"
          value={contact.phone}
          placeholder="(512) 555-0142"
          onChange={(value) => onChange({ phone: value })}
          required={isPrimary}
          error={errors[`${prefix}.phone`]}
        />
        <Select
          id={idFor('phone-type')}
          label="Phone type"
          value={contact.phoneType}
          options={PHONE_TYPES}
          onChange={(value) => onChange({ phoneType: value })}
        />
        <TextInput
          id={idFor('alt-phone')}
          label="Alternate phone"
          type="tel"
          value={contact.altPhone}
          onChange={(value) => onChange({ altPhone: value })}
        />
        <TextInput
          id={idFor('email')}
          label="Email"
          type="email"
          value={contact.email}
          placeholder="name@example.com"
          onChange={(value) => onChange({ email: value })}
          error={errors[`${prefix}.email`]}
        />
        <Select
          id={idFor('preferred-method')}
          label="Preferred contact method"
          value={contact.preferredContactMethod}
          options={CONTACT_METHODS}
          onChange={(value) => onChange({ preferredContactMethod: value })}
        />
        <Select
          id={idFor('best-time')}
          label="Best time to reach"
          value={contact.bestTimeToContact}
          options={CONTACT_TIMES}
          onChange={(value) => onChange({ bestTimeToContact: value })}
        />
      </div>

      <div className="mt-4 grid gap-2 rounded-md border border-slate-200 bg-white p-3 sm:grid-cols-3">
        <Checkbox
          id={idFor('decision-maker')}
          label="Decision maker"
          checked={contact.isDecisionMaker}
          onChange={(checked) => onChange({ isDecisionMaker: checked })}
        />
        <Checkbox
          id={idFor('poa')}
          label="Power of attorney"
          checked={contact.isPowerOfAttorney}
          onChange={(checked) => onChange({ isPowerOfAttorney: checked })}
        />
        <Checkbox
          id={idFor('emergency')}
          label="Emergency contact"
          checked={contact.isEmergencyContact}
          onChange={(checked) => onChange({ isEmergencyContact: checked })}
        />
      </div>

      <div className="mt-4">
        <Checkbox
          id={idFor('same-address')}
          label="Mailing address is the same as the resident's"
          checked={contact.addressSameAsResident}
          onChange={(checked) => onChange({ addressSameAsResident: checked })}
        />
      </div>

      {!contact.addressSameAsResident && (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TextInput
            id={idFor('street')}
            label="Street address"
            value={contact.street}
            onChange={(value) => onChange({ street: value })}
            className="lg:col-span-2"
          />
          <TextInput
            id={idFor('city')}
            label="City"
            value={contact.city}
            onChange={(value) => onChange({ city: value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              id={idFor('state')}
              label="State"
              value={contact.state}
              options={US_STATES}
              onChange={(value) => onChange({ state: value })}
              placeholder="—"
            />
            <TextInput
              id={idFor('zip')}
              label="ZIP"
              value={contact.zip}
              onChange={(value) => onChange({ zip: value })}
            />
          </div>
        </div>
      )}

      <TextArea
        id={idFor('notes')}
        label="Contact notes"
        value={contact.notes}
        onChange={(value) => onChange({ notes: value })}
        rows={2}
        placeholder="Availability, language preference, who to call first…"
        className="mt-4"
      />
    </div>
  )
}
