## Context

The `AddCandidate.tsx` page exists as a placeholder with only a heading. The backend already has a `POST /api/candidates` endpoint that expects `firstName`, `lastName`, `email`, `phone`, and `address`. This ticket adds the frontend form UI to collect personal data, with client-side validation, before wiring up submission in a later ticket.

## Goals / Non-Goals

**Goals:**
- Render a personal-info form section with 5 fields and accessible labels.
- Validate required fields (firstName, lastName, email) and email format on the client side.
- Show inline error messages per field.
- Integrate the form into `AddCandidate.tsx`, replacing the placeholder.

**Non-Goals:**
- No API submission — form submission to the backend is a later ticket.
- No education or work experience sections — those are separate tickets.
- No global form library (e.g., React Hook Form, Formik) — use plain React state.
- No styling library — basic inline or plain CSS is sufficient.

## Decisions

### 1. Form state management: plain `useState` per field vs custom `useForm` hook

**Decision:** Use a single `useState` with an object for all field values, plus a separate `errors` state object. No external library.

**Rationale:** The form has only 5 fields. A custom hook or library would add complexity without benefit. Keeping state in the parent `CandidateForm` and passing props to `PersonalInfoSection` keeps the component pure and testable.

### 2. Component structure: CandidateForm + PersonalInfoSection

**Decision:** `CandidateForm` owns state and validation logic. `PersonalInfoSection` is a presentational component receiving field values, errors, and an `onChange` handler.

**Rationale:** This separation allows future sections (education, work experience) to be added alongside `PersonalInfoSection` without restructuring. `PersonalInfoSection` stays focused and easy to test in isolation.

### 3. Validation approach: on-submit with touched tracking

**Decision:** Validate all fields on form submit. Track which fields have been touched to avoid showing errors before user interaction.

**Rationale:** Validating on every keystroke is noisy. Validating only on submit with touched-field awareness provides a clean UX — errors appear after the user tries to submit or leaves a field.

### 4. Email validation: regex pattern

**Decision:** Use a simple regex (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) for email format validation.

**Rationale:** Covers standard email formats without pulling in a validation library. Matches the backend's validation expectations.

## Risks / Trade-offs

- **No form library** — If future tickets add many more fields or complex validation, we may need to adopt a library. For now the scope is small enough. Mitigation: the component structure is clean enough to wrap later.
- **No API integration** — The form currently does nothing on submit. Mitigation: a follow-up ticket will wire up the POST request.
