## Why

The AddCandidate page currently shows only a placeholder heading. Users need a functional form to enter candidate personal data (name, email, phone, address) as the first step of the candidate creation flow. This is the foundational UI for the core "add candidate" user story.

## What Changes

- Create `CandidateForm.tsx` as the main form container component in `frontend/src/components/candidates/`.
- Create `PersonalInfoSection.tsx` with 5 fields: firstName (required), lastName (required), email (required, format validated), phone (optional), address (optional).
- Each field renders an accessible label and inline validation error messages.
- Form state managed via `useState` or a custom `useForm` hook.
- Integrate the form into the existing `AddCandidate.tsx` page, replacing the placeholder.
- Add tests for field rendering, required-field validation, email format validation, and optional-field behavior.

## Capabilities

### New Capabilities
- `candidate-personal-form`: Frontend form section for capturing candidate personal data with client-side validation and accessible labels.

### Modified Capabilities
<!-- No existing spec requirements are changing. The form is a new frontend capability that will eventually call the existing candidate-api. -->

## Impact

- **Frontend only** — no backend or database changes.
- **New files:** `CandidateForm.tsx`, `PersonalInfoSection.tsx`, `PersonalInfoSection.test.tsx` in `frontend/src/`.
- **Modified file:** `AddCandidate.tsx` — replaces placeholder with the form.
- **Specialist agents:** `veil` (React components, forms, tests).
