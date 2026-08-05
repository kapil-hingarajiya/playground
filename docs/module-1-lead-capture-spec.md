# Lead Capture (Manual) — Screen Specification

Module 1 — Resident Acquisition · Screen 2 of 24

Manual intake used by sales counselors and front-desk staff for walk-ins, inbound
phone inquiries, and referral calls. The goal is a complete-enough record in under
three minutes while the family is still on the phone, so only seven fields block a save.

## Layout

A single scrolling form of seven numbered sections, a sticky right rail (lead score,
duplicate check, required-field checklist), and a fixed action bar with
**Clear form**, **Save as draft**, and **Save lead**. The primary button becomes
**Save lead & schedule tour** when tour scheduling is toggled on.

## Required fields

| Field | Why it blocks the save |
|---|---|
| Inquiry date | Anchors the response-time SLA |
| Lead source | Source attribution and marketing ROI |
| Community of interest | Drives routing and inventory |
| Resident last name | Minimum identity for duplicate matching |
| Care type of interest | Routes to the right counselor and assessment path |
| Primary contact: name, relationship, and phone or email | Without a reachable contact the lead cannot be worked |
| Privacy consent | Must precede storing health-related details |

## Section 1 — Inquiry details

| Field | Type | Notes |
|---|---|---|
| Inquiry date | Date | Required, defaults to today |
| Inquiry time | Time | Defaults to now |
| Channel | Select | Phone, In person, Email, SMS, Mail, Fax |
| Lead source | Select | Required; walk-in, referral partner, discharge planner, aggregator, event, etc. |
| Source detail | Text | Campaign, event name, or referring person |
| Referring organization | Text | Enabled only for referral-type sources |
| Community of interest | Select | Required |
| Assign to counselor | Select | Leave "Unassigned" to fall through to routing rules |
| Urgency | Select | Hot / Warm / Cold |
| What is the family asking for? | Textarea | Capture the caller's own words |

## Section 2 — Prospective resident

Name (first, middle, last, preferred), date of birth with derived age, gender,
marital status, preferred language, veteran status, current living situation,
current care provider, current address, and a couple-placement toggle that reveals
a spouse or partner name.

Only the last name is required — callers often withhold details on a first contact.

## Section 3 — Care needs

Care type of interest (multi-select, required), reported conditions, assistance
needed with daily activities, mobility level, cognitive status, risk flags
(fall, wandering, behavioral, medication management, oxygen), dietary needs, and
care notes.

This is triage only. The full clinical assessment is a separate screen later in the pipeline.

## Section 4 — Financial qualification

Expected payment sources (multi-select), monthly budget range, financial decision
maker, whether a power of attorney is in place, and financial notes.

## Section 5 — Family contacts

A repeatable contact card. The first card is the primary contact and cannot be removed.
Each card holds name, relationship, phone and phone type, alternate phone, email,
preferred contact method, best time to reach, role flags (decision maker, power of
attorney, emergency contact), an optional mailing address, and notes.

## Section 6 — Timeline and preferences

Desired move-in timeframe, target move-in date, unit preference, other communities
being considered, whether a pet is involved, and special requests.

## Section 7 — Disposition and next step

Lead status, pipeline stage, next action, follow-up date, an inline tour scheduler,
consent checkboxes (privacy notice, marketing consent, do-not-call), and internal notes.

A follow-up date is required whenever a next action other than "No further action"
is selected, so no lead is saved without an owner and a date.

## Validation rules

- Phone numbers must contain at least 10 digits.
- Email addresses must match a standard address pattern.
- The primary contact needs a phone number or an email address, not necessarily both.
- Selecting "Schedule a tour now" requires a tour date.
- A next action other than "No further action" requires a follow-up date.
- Privacy consent must be checked before saving.
- On a failed submit the form scrolls to the first invalid field and shows a summary count.

## Right rail behavior

**Lead score** (0–100) is weighted by urgency, move-in timeframe, payment source,
known budget, care type, and whether the primary contact is the decision maker.
It updates live and is used to prioritize follow-up in the pipeline.

**Duplicate check** matches the entered name or a 10-digit phone number against
existing leads and shows the current owner and creation date, so a second family
member calling in does not create a competing record. In this prototype it runs
against a fixed sample list; in production it would be a debounced server lookup.

**Required-to-save checklist** ticks off the seven blocking fields as they are completed.

## What happens on save

1. The lead is created with a generated ID and placed in the selected pipeline stage.
2. If a counselor was chosen the lead is assigned directly, otherwise routing rules apply.
3. A follow-up task is created for the next action and follow-up date.
4. If tour scheduling was toggled on, a calendar event is created and the stage moves
   to Tour scheduled.
5. Consent flags are written to the communication preferences that gate email and SMS.

The confirmation banner offers **Capture another lead** for back-to-back intake calls.

## Known prototype limitations

State is held in React with no backend, so saved leads are not persisted. Duplicate
detection, counselor lists, and communities come from fixed sample data in
`src/features/leadCapture/options.ts`. The lead score weighting is a placeholder
and should be tuned against real conversion data.
