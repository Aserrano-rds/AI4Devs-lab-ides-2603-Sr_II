## 1. Component Structure

- [x] 1.1 Create `frontend/src/components/candidates/PersonalInfoSection.tsx` — presentational component with 5 fields (firstName, lastName, email, phone, address) and accessible labels. Receives values, errors, and onChange handler as props.
- [x] 1.2 Create `frontend/src/components/candidates/CandidateForm.tsx` — container component that manages form state (values + errors), validation logic, and renders PersonalInfoSection.

## 2. Page Integration

- [x] 2.1 Update `frontend/src/pages/AddCandidate.tsx` to import and render CandidateForm, replacing the placeholder heading content.

## 3. Tests

- [x] 3.1 Create `frontend/src/tests/PersonalInfoSection.test.tsx` with tests: all 5 fields render with labels, required field validation errors on submit, email format validation, optional fields do not generate errors.
