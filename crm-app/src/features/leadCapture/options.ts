export const LEAD_SOURCES = [
  'Walk-in',
  'Inbound phone call',
  'Website inquiry (logged manually)',
  'Referral partner',
  'Hospital / SNF discharge planner',
  'Physician referral',
  'Placement agency / aggregator',
  'Family or friend referral',
  'Current resident referral',
  'Event / seminar',
  'Print or direct mail',
  'Other',
]

export const INQUIRY_CHANNELS = ['Phone', 'In person', 'Email', 'SMS', 'Mail', 'Fax']

export const COMMUNITIES = [
  'Maple Grove — Assisted Living',
  'Maple Grove — Memory Care',
  'Riverside Independent Living',
  'Cedar Point Senior Living',
]

export const COUNSELORS = [
  'Unassigned',
  'Dana Whitfield',
  'Marcus Lee',
  'Priya Raman',
  'Tom Alvarez',
]

export const URGENCY_LEVELS = ['Hot — needs placement now', 'Warm — actively looking', 'Cold — researching']

export const GENDERS = ['Female', 'Male', 'Other', 'Prefer not to say']

export const MARITAL_STATUSES = ['Single', 'Married', 'Widowed', 'Divorced', 'Partnered']

export const LANGUAGES = ['English', 'Spanish', 'Mandarin', 'Tagalog', 'Vietnamese', 'Russian', 'Other']

export const YES_NO_UNKNOWN = ['Yes', 'No', 'Unknown']

export const LIVING_SITUATIONS = [
  'Own home / apartment',
  'Living with family',
  'Independent living',
  'Assisted living',
  'Memory care',
  'Skilled nursing facility',
  'Hospital',
  'Rehabilitation facility',
  'Other',
]

export const CARE_TYPES = [
  'Independent Living',
  'Assisted Living',
  'Memory Care',
  'Skilled Nursing',
  'Respite / short stay',
  'Adult day program',
]

export const CONDITIONS = [
  "Alzheimer's / dementia",
  'Mobility impairment',
  'Diabetes',
  'Cardiac condition',
  'Stroke history',
  "Parkinson's",
  'COPD / respiratory',
  'Vision or hearing loss',
  'Incontinence',
  'Depression / anxiety',
]

export const ADL_SUPPORT = [
  'Bathing',
  'Dressing',
  'Grooming',
  'Toileting',
  'Transferring',
  'Eating',
  'Medication management',
  'Housekeeping',
]

export const MOBILITY_LEVELS = ['Independent', 'Cane', 'Walker', 'Wheelchair', 'Bed-bound']

export const COGNITIVE_STATUSES = [
  'No known impairment',
  'Mild forgetfulness',
  'Moderate impairment',
  'Advanced impairment',
  'Not yet assessed',
]

export const PAYMENT_SOURCES = [
  'Private pay',
  'Long-term care insurance',
  'VA benefits (Aid & Attendance)',
  'Medicaid',
  'Medicaid pending',
  'Medicare (short-term)',
  'Family contribution',
  'Proceeds from home sale',
]

export const BUDGET_RANGES = [
  'Under $3,000 / month',
  '$3,000 – $4,500 / month',
  '$4,500 – $6,000 / month',
  '$6,000 – $8,000 / month',
  'Over $8,000 / month',
  'Not yet determined',
]

export const RELATIONSHIPS = [
  'Self',
  'Spouse / partner',
  'Son',
  'Daughter',
  'Daughter-in-law',
  'Son-in-law',
  'Sibling',
  'Niece / nephew',
  'Grandchild',
  'Friend',
  'Guardian',
  'Case manager / social worker',
  'Other',
]

export const PHONE_TYPES = ['Mobile', 'Home', 'Work']

export const CONTACT_METHODS = ['Phone call', 'Text message', 'Email', 'Mail']

export const CONTACT_TIMES = ['Morning', 'Afternoon', 'Evening', 'Weekends', 'Anytime']

export const MOVE_IN_TIMEFRAMES = [
  'Immediate (within 30 days)',
  '1 – 3 months',
  '3 – 6 months',
  '6 – 12 months',
  'Just researching',
]

export const UNIT_PREFERENCES = [
  'Studio',
  'One bedroom',
  'Two bedroom',
  'Shared / companion suite',
  'Private suite',
  'No preference',
]

export const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Nurture', 'Disqualified']

export const PIPELINE_STAGES = [
  'Inquiry',
  'Contacted',
  'Tour scheduled',
  'Toured',
  'Assessment',
  'Application',
  'Deposit',
  'Move-in scheduled',
]

export const NEXT_ACTIONS = [
  'Schedule a tour',
  'Call back',
  'Send information packet',
  'Schedule clinical assessment',
  'Add to waitlist',
  'Refer to another community',
  'No further action',
]

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS',
  'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY',
  'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV',
  'WI', 'WY',
]

/** Stand-in for the server-side duplicate check that would run on phone/name match. */
export const EXISTING_LEADS = [
  { name: 'Eleanor Whitmore', phone: '5125550142', owner: 'Dana Whitfield', createdAt: '2026-07-28' },
  { name: 'Harold Simms', phone: '5125550190', owner: 'Marcus Lee', createdAt: '2026-08-01' },
]
