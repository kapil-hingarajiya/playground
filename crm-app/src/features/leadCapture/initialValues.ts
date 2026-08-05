import type { FamilyContact, LeadFormValues } from './types'

function today() {
  return new Date().toISOString().slice(0, 10)
}

function currentTime() {
  return new Date().toTimeString().slice(0, 5)
}

export function createContact(isPrimary = false): FamilyContact {
  return {
    id: crypto.randomUUID(),
    firstName: '',
    lastName: '',
    relationship: '',
    phone: '',
    phoneType: 'Mobile',
    altPhone: '',
    email: '',
    preferredContactMethod: 'Phone call',
    bestTimeToContact: 'Anytime',
    isPrimary,
    isDecisionMaker: isPrimary,
    isPowerOfAttorney: false,
    isEmergencyContact: isPrimary,
    addressSameAsResident: false,
    street: '',
    city: '',
    state: '',
    zip: '',
    notes: '',
  }
}

export function createInitialValues(): LeadFormValues {
  return {
    inquiryDate: today(),
    inquiryTime: currentTime(),
    leadSource: '',
    sourceDetail: '',
    referralOrganization: '',
    inquiryChannel: 'Phone',
    communityOfInterest: '',
    assignedTo: 'Unassigned',
    capturedBy: 'Dana Whitfield',
    urgency: '',
    inquirySummary: '',

    firstName: '',
    middleName: '',
    lastName: '',
    preferredName: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    preferredLanguage: 'English',
    isVeteran: 'Unknown',
    couplePlacement: false,
    spouseName: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    currentLivingSituation: '',
    currentProvider: '',

    careTypes: [],
    conditions: [],
    adlSupport: [],
    mobility: '',
    cognitiveStatus: '',
    fallRisk: false,
    wanderRisk: false,
    behavioralConcerns: false,
    medicationManagement: false,
    oxygenUse: false,
    dietaryNeeds: '',
    careNotes: '',

    paymentSources: [],
    monthlyBudget: '',
    financialDecisionMaker: '',
    hasPowerOfAttorney: 'Unknown',
    financialNotes: '',

    contacts: [createContact(true)],

    moveInTimeframe: '',
    targetMoveInDate: '',
    unitPreference: '',
    petsInvolved: false,
    otherCommunitiesConsidered: '',
    specialRequests: '',

    leadStatus: 'New',
    pipelineStage: 'Inquiry',
    nextAction: '',
    nextFollowUpDate: '',
    scheduleTourNow: false,
    tourDate: '',
    tourTime: '',
    hipaaAcknowledged: false,
    marketingConsent: false,
    doNotCall: false,
    internalNotes: '',
  }
}
