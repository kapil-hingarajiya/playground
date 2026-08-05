import type { LeadFormErrors, LeadFormValues } from './types'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

export function validateLead(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {}

  if (!values.inquiryDate) errors.inquiryDate = 'Inquiry date is required.'
  if (!values.leadSource) errors.leadSource = 'Select how this inquiry came in.'
  if (!values.communityOfInterest) errors.communityOfInterest = 'Select the community of interest.'
  if (!values.lastName.trim()) errors.lastName = "Enter the prospective resident's last name."
  if (values.careTypes.length === 0) errors.careTypes = 'Select at least one care type of interest.'

  const primary = values.contacts[0]
  if (primary) {
    if (!primary.firstName.trim() && !primary.lastName.trim()) {
      errors['contacts.0.lastName'] = 'Enter a name for the primary contact.'
    }
    if (!primary.relationship) {
      errors['contacts.0.relationship'] = 'Select the relationship to the resident.'
    }
    if (!primary.phone.trim() && !primary.email.trim()) {
      errors['contacts.0.phone'] = 'Provide a phone number or an email address.'
    }
    if (primary.phone.trim() && digitsOnly(primary.phone).length < 10) {
      errors['contacts.0.phone'] = 'Enter a 10-digit phone number.'
    }
    if (primary.email.trim() && !EMAIL_PATTERN.test(primary.email.trim())) {
      errors['contacts.0.email'] = 'Enter a valid email address.'
    }
  }

  values.contacts.slice(1).forEach((contact, index) => {
    const position = index + 1
    if (contact.email.trim() && !EMAIL_PATTERN.test(contact.email.trim())) {
      errors[`contacts.${position}.email`] = 'Enter a valid email address.'
    }
    if (contact.phone.trim() && digitsOnly(contact.phone).length < 10) {
      errors[`contacts.${position}.phone`] = 'Enter a 10-digit phone number.'
    }
  })

  if (values.scheduleTourNow && !values.tourDate) {
    errors.tourDate = 'Pick a tour date or turn off tour scheduling.'
  }
  if (values.nextAction && values.nextAction !== 'No further action' && !values.nextFollowUpDate) {
    errors.nextFollowUpDate = 'Set a follow-up date for the next action.'
  }
  if (!values.hipaaAcknowledged) {
    errors.hipaaAcknowledged = 'Confirm the privacy notice was provided before saving health details.'
  }

  return errors
}

/** Simple qualification score used to prioritize follow-up in the pipeline. */
export function scoreLead(values: LeadFormValues) {
  let score = 0
  if (values.urgency.startsWith('Hot')) score += 30
  else if (values.urgency.startsWith('Warm')) score += 18

  if (values.moveInTimeframe === 'Immediate (within 30 days)') score += 25
  else if (values.moveInTimeframe === '1 – 3 months') score += 15
  else if (values.moveInTimeframe === '3 – 6 months') score += 8

  if (values.paymentSources.includes('Private pay')) score += 20
  else if (values.paymentSources.some((source) => source !== 'Medicaid pending')) score += 10

  if (values.monthlyBudget && values.monthlyBudget !== 'Not yet determined') score += 10
  if (values.careTypes.length > 0) score += 5
  if (values.contacts[0]?.isDecisionMaker) score += 10

  return Math.min(score, 100)
}
