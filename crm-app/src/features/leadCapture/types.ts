export type FamilyContact = {
  id: string
  firstName: string
  lastName: string
  relationship: string
  phone: string
  phoneType: string
  altPhone: string
  email: string
  preferredContactMethod: string
  bestTimeToContact: string
  isPrimary: boolean
  isDecisionMaker: boolean
  isPowerOfAttorney: boolean
  isEmergencyContact: boolean
  addressSameAsResident: boolean
  street: string
  city: string
  state: string
  zip: string
  notes: string
}

export type LeadFormValues = {
  // Inquiry
  inquiryDate: string
  inquiryTime: string
  leadSource: string
  sourceDetail: string
  referralOrganization: string
  inquiryChannel: string
  communityOfInterest: string
  assignedTo: string
  capturedBy: string
  urgency: string
  inquirySummary: string

  // Prospective resident
  firstName: string
  middleName: string
  lastName: string
  preferredName: string
  dateOfBirth: string
  gender: string
  maritalStatus: string
  preferredLanguage: string
  isVeteran: string
  couplePlacement: boolean
  spouseName: string
  street: string
  city: string
  state: string
  zip: string
  currentLivingSituation: string
  currentProvider: string

  // Care needs
  careTypes: string[]
  conditions: string[]
  adlSupport: string[]
  mobility: string
  cognitiveStatus: string
  fallRisk: boolean
  wanderRisk: boolean
  behavioralConcerns: boolean
  medicationManagement: boolean
  oxygenUse: boolean
  dietaryNeeds: string
  careNotes: string

  // Financial
  paymentSources: string[]
  monthlyBudget: string
  financialDecisionMaker: string
  hasPowerOfAttorney: string
  financialNotes: string

  // Contacts
  contacts: FamilyContact[]

  // Interest & timeline
  moveInTimeframe: string
  targetMoveInDate: string
  unitPreference: string
  petsInvolved: boolean
  otherCommunitiesConsidered: string
  specialRequests: string

  // Disposition
  leadStatus: string
  pipelineStage: string
  nextAction: string
  nextFollowUpDate: string
  scheduleTourNow: boolean
  tourDate: string
  tourTime: string
  hipaaAcknowledged: boolean
  marketingConsent: boolean
  doNotCall: boolean
  internalNotes: string
}

export type LeadFormErrors = Partial<Record<string, string>>
