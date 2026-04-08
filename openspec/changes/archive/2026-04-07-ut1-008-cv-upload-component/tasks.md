## 1. CvUploadSection Component — `frontend-developer`

- [x] 1.1 Create `frontend/src/components/candidates/CvUploadSection.tsx` with props `file: File | null`, `error: string`, and `onFileChange: (file: File | null) => void`.
- [x] 1.2 Implement hidden `<input type="file" accept=".pdf,.docx">` triggered by a "Seleccionar archivo" button.
- [x] 1.3 On file change, validate the extension is `.pdf` or `.docx`; if invalid, call `onFileChange(null)` and surface the error via a callback or internal display.
- [x] 1.4 Display the selected file name when a file is set.
- [x] 1.5 Add a "Quitar archivo" button that calls `onFileChange(null)` to clear the selection.
- [x] 1.6 Display the hint text "Tamaño máximo: 5 MB".
- [x] 1.7 Display the error message "Solo se permiten archivos PDF o DOCX" when an invalid file is rejected.

## 2. CandidateForm Integration — `frontend-developer`

- [x] 2.1 Add `cvFile: File | null` and `cvError: string` state to `CandidateForm`.
- [x] 2.2 Create a `handleCvFileChange` handler that sets `cvFile` state and clears/sets `cvError` based on validation.
- [x] 2.3 Render `<CvUploadSection>` below `<WorkExperienceSection>` passing `file`, `error`, and `onFileChange` props.

## 3. Tests — `frontend-developer`

- [x] 3.1 Create `frontend/src/tests/CvUploadSection.test.tsx`.
- [x] 3.2 Test: file input renders with correct `accept` attribute.
- [x] 3.3 Test: selecting a valid PDF file displays the file name.
- [x] 3.4 Test: selecting an invalid file (e.g. `.txt`) shows the error message.
- [x] 3.5 Test: clicking "Quitar archivo" clears the displayed file name.
- [x] 3.6 Test: the "Tamaño máximo: 5 MB" hint is visible.

## 4. Verification — `frontend-developer`

- [x] 4.1 Run `npm test` from `frontend/` and confirm all tests pass.
- [x] 4.2 Verify no TypeScript compilation errors with `npx tsc --noEmit`.
