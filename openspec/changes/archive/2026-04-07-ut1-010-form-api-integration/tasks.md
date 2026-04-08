## 1. Notification Component

- [x] 1.1 Create `frontend/src/components/common/Notification.tsx` — presentational component with `type` (success/error), `message`, and `onClose` props. Include success (green) and error (red) styling. Add close button. `[frontend-developer]`
- [x] 1.2 Add auto-dismiss logic: the parent or the component itself calls `onClose` after 5 seconds via `setTimeout`/`useEffect`. `[frontend-developer]`

## 2. Form Submission Logic

- [x] 2.1 Add submission state to `CandidateForm.tsx`: `isSubmitting` (boolean), `notification` ({type, message} | null), and `serverFieldErrors` (for 400 responses). `[frontend-developer]`
- [x] 2.2 Implement `handleSubmit` flow: validate → set `isSubmitting` → call `createCandidate()` → if CV file, call `uploadCv(id, file)` → show success notification → redirect to `/` after 2s delay. `[frontend-developer]`
- [x] 2.3 Disable submit button and show loading text ("Guardando...") when `isSubmitting` is true. `[frontend-developer]`

## 3. Error Handling

- [x] 3.1 Handle 400 errors: map `ApiError.details` to per-field errors displayed in the form (merge with existing client-side error state). `[frontend-developer]`
- [x] 3.2 Handle 409 errors: show error notification "Ya existe un candidato con este correo electrónico". `[frontend-developer]`
- [x] 3.3 Handle 500 errors: show error notification "Error del servidor. Por favor, inténtelo de nuevo más tarde." `[frontend-developer]`
- [x] 3.4 Handle network errors (TypeError from fetch): show error notification "Error de conexión. Verifique su conexión a internet." `[frontend-developer]`

## 4. Integration with Navigation

- [x] 4.1 Add `useNavigate` from react-router-dom to `CandidateForm.tsx`. After success notification, call `navigate('/')` with a 2-second delay. `[frontend-developer]`

## 5. Testing

- [x] 5.1 Create `frontend/src/tests/CandidateFormIntegration.test.tsx`: test successful submission shows success notification message. Mock `candidateService`. `[frontend-developer]`
- [x] 5.2 Test successful submission with CV file calls both `createCandidate` and `uploadCv`. `[frontend-developer]`
- [x] 5.3 Test server validation error (400) maps errors to form fields. `[frontend-developer]`
- [x] 5.4 Test duplicate email error (409) shows specific notification. `[frontend-developer]`
- [x] 5.5 Test network error shows connection error notification. `[frontend-developer]`
- [x] 5.6 Test submit button is disabled during submission. `[frontend-developer]`

## 6. Verification

- [x] 6.1 Run full frontend test suite (`npm test` from `frontend/`) and confirm all tests pass. `[frontend-developer]`
- [x] 6.2 Run TypeScript type check (`npx tsc --noEmit` from `frontend/`) and confirm no type errors. `[frontend-developer]`
