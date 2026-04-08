## Context

The candidate form (`CandidateForm.tsx`) has full UI with client-side validation for personal info, education, work experience, and CV upload. The submit handler currently does nothing (`// TODO: submit to API`). The API service layer (`candidateService.ts`) already provides `createCandidate()` and `uploadCv()` functions, and the `ApiError` class supports structured error details with per-field messages. The frontend has routing via react-router-dom with a Dashboard at `/` and AddCandidate at `/candidates/add`.

## Goals / Non-Goals

**Goals:**
- Wire form submission to `candidateService.createCandidate()` + conditional `uploadCv()`
- Show loading state during submission (disabled button, spinner text)
- Display success notification with auto-dismiss, then redirect to Dashboard
- Map all error types (400, 409, 500, network) to user-facing messages
- Create a reusable Notification component

**Non-Goals:**
- Modifying the backend API or database schema
- Adding optimistic updates or caching
- Global state management (no Redux/Context for notifications)
- Retry logic for failed requests

## Decisions

### 1. Local state for submission flow (no Context/Redux)
All submission state (`isSubmitting`, `notification`, `serverErrors`) will live as local `useState` hooks in `CandidateForm.tsx`. The form is the only consumer and there's no need to share this state.

**Alternative considered**: React Context for notifications — rejected as over-engineering for a single form.

### 2. Two-step submission: create then upload
The form will call `createCandidate()` first, then `uploadCv(candidateId, file)` only if a CV file is selected. This matches the existing API design (candidate must exist before CV upload).

**Alternative considered**: Single multipart request — rejected because the API is already designed as two endpoints.

### 3. Notification as a standalone presentational component
`Notification.tsx` in `components/common/` will be a pure presentational component receiving `type`, `message`, and `onClose` props. The parent manages visibility and auto-dismiss via `setTimeout`. This keeps the component reusable and testable.

### 4. Error mapping strategy
- **400 (validation)**: Map `ApiError.details` array to per-field errors using the existing `errors` state structure.
- **409 (duplicate email)**: Show specific notification: "Ya existe un candidato con este correo electr\u00f3nico".
- **500 (server)**: Show generic notification: "Error del servidor. Por favor, int\u00e9ntelo de nuevo m\u00e1s tarde."
- **Network error** (TypeError from fetch): Show "Error de conexi\u00f3n. Verifique su conexi\u00f3n a internet."

### 5. Post-success redirect with delay
After success, show the notification for ~2 seconds, then navigate to `/` using `useNavigate()`. This gives the user time to see the confirmation before redirect.

## Risks / Trade-offs

- **[CV upload failure after candidate creation]** → The candidate will exist without a CV. Acceptable for MVP — the user can upload later. A future ticket could add cleanup or retry.
- **[Auto-dismiss timing vs redirect]** → The 2s delay before redirect is a UX trade-off. Too short and users miss the message; too long and it feels sluggish. 2s is a reasonable middle ground.
- **[No global notification system]** → If future forms need notifications, we may need to extract to Context. For now, local state is simpler and sufficient.
