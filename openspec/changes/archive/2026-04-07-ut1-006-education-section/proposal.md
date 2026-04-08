## Why

The candidate form currently only captures personal information. Recruiters need to record a candidate's educational background — multiple degrees, institutions, and dates — to evaluate qualifications. This is the next section required by UT-1 (Add Candidate to System).

## What Changes

- New `EducationSection` React component with dynamic add/remove education blocks
- Each block captures: institution (required), degree (required), fieldOfStudy (optional), startDate (required), endDate (optional)
- Integration into `CandidateForm.tsx` below the personal info section
- Validation: when an education block exists, institution, degree, and startDate are mandatory
- New test suite for the education section

## Capabilities

### New Capabilities
- `candidate-education-form`: Dynamic education section allowing recruiters to add/remove multiple education records with field validation

### Modified Capabilities
- `candidate-personal-form`: CandidateForm integration — the form now includes the education section below personal info and validates education entries on submit

## Impact

- **Frontend components:** New `EducationSection.tsx`, modified `CandidateForm.tsx` (state, validation, rendering)
- **Tests:** New `EducationSection.test.tsx`
- **No backend or database changes** — this ticket is frontend-only
- **Specialist agents:** `veil` (frontend implementation)
