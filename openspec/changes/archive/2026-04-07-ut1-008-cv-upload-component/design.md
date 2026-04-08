## Context

The `CandidateForm` component currently renders three sections: `PersonalInfoSection`, `EducationSection`, and `WorkExperienceSection`. Each is a controlled component that lifts state to the parent form. The form validates on submit and will eventually POST to the backend API (UT1-010).

This change adds a fourth section — `CvUploadSection` — that lets the recruiter select a PDF or DOCX file. The file is stored in `CandidateForm` state as a `File | null` so it can be sent as `multipart/form-data` in the future integration ticket.

## Goals / Non-Goals

**Goals:**
- Provide a file input restricted to `.pdf` and `.docx` formats.
- Display the selected file name and allow removal.
- Show a client-side error for invalid file types.
- Indicate the 5 MB maximum file size.
- Follow the same controlled-component pattern as sibling sections.

**Non-Goals:**
- Drag-and-drop zone (future enhancement).
- Actual upload to the server (UT1-010).
- Client-side file size enforcement beyond a visual hint (backend enforces the real limit).
- File content preview (PDF viewer, etc.).

## Decisions

### 1. Controlled `File | null` state in parent
**Choice:** `CvUploadSection` receives `file: File | null` and `onFileChange: (file: File | null) => void` props. The parent `CandidateForm` owns the state.
**Rationale:** Consistent with how `PersonalInfoSection`, `EducationSection`, and `WorkExperienceSection` already work — all state lives in the parent. This keeps the integration simple for UT1-010.
**Alternative considered:** Uncontrolled file input with `useRef` — rejected because it breaks the existing pattern and complicates form submission.

### 2. Validation on change, not on submit
**Choice:** When the user selects a file, immediately check the extension against `.pdf` / `.docx`. If invalid, show an inline error and do not set the file in state.
**Rationale:** Provides instant feedback. The file input `accept` attribute already restricts the file picker, but users can bypass it, so programmatic validation is needed.
**Alternative considered:** Validate only on form submit — rejected because delaying feedback for a file type error is a poor UX.

### 3. Native `<input type="file">` with hidden input + styled button
**Choice:** Use a visually hidden `<input type="file">` triggered by a styled `<button>`. This avoids the inconsistent browser-native file input styling.
**Rationale:** Clean UX that matches the rest of the form. No extra dependencies needed.

### 4. No new dependencies
**Choice:** Pure React — no file upload libraries.
**Rationale:** The component only selects a file locally; there's no upload logic. Adding a library like `react-dropzone` would be premature for this scope.

## Risks / Trade-offs

- **[Risk] Users bypass `accept` attribute** → Mitigated by programmatic extension check on change.
- **[Risk] Large files selected but not validated client-side** → Acceptable trade-off; the backend enforces the 5 MB limit. The UI shows an informational hint only.
- **[Trade-off] No drag-and-drop** → Keeps scope small. Can be added later without breaking the component API.
