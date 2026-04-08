## Why

The candidate form (`CandidateForm.tsx`) has a complete UI with validation but its submit handler is a no-op (`// TODO: submit to API`). Users cannot actually create candidates. We need to wire the form to the existing `candidateService` API layer and provide user feedback (success/error notifications) to close the loop on the "Add Candidate" user story.

## What Changes

- **Connect form submission to API**: Call `createCandidate()` then optionally `uploadCv()` from the existing `candidateService.ts`.
- **Loading state**: Disable the submit button and show a spinner/indicator while the request is in flight to prevent double submission.
- **Notification component**: New `Notification.tsx` component supporting `success` and `error` types with auto-dismiss (5s) and manual close.
- **Success flow**: Show "Candidato añadido exitosamente al sistema", then redirect to Dashboard (`/`).
- **Error handling**: Map API errors to user-facing messages — validation errors (400) shown per-field, duplicate email (409), server error (500), and network failures each get specific messages.
- **Integration tests**: Cover success, server validation errors, and network failure scenarios.

## Capabilities

### New Capabilities
- `form-api-integration`: Submission logic connecting CandidateForm to candidateService, including loading state, error mapping, and post-success redirect.
- `notification-ui`: Reusable notification component for success/error feedback with auto-dismiss.

### Modified Capabilities

## Impact

- `frontend/src/components/candidates/CandidateForm.tsx` — significant changes to submit handler and new state management.
- `frontend/src/components/common/Notification.tsx` — new file.
- `frontend/src/tests/CandidateFormIntegration.test.tsx` — new integration test file.
- No backend changes. No database changes. No breaking changes.
- Agents involved: **frontend-developer** only.
