## Why

The candidate creation form currently collects personal info, education, and work experience, but lacks the ability to attach a CV document. Recruiters need to upload a candidate's CV (PDF or DOCX) as part of the creation flow. This ticket adds the frontend file-selection component; the actual server upload is deferred to the integration ticket UT1-010.

## What Changes

- New `CvUploadSection` component with file input restricted to PDF/DOCX, max 5 MB indication, file name display, and a remove button.
- Integration of `CvUploadSection` into `CandidateForm` below the work experience section.
- Client-side validation: rejects non-PDF/DOCX files with an error message.
- The selected `File` object is lifted to `CandidateForm` state for later submission.

## Capabilities

### New Capabilities
- `cv-upload-ui`: Frontend component for selecting and previewing a CV file before submission.

### Modified Capabilities
_(none — the existing `cv-upload` spec covers the backend API and is unaffected)_

## Impact

- **Files created:** `frontend/src/components/candidates/CvUploadSection.tsx`, `frontend/src/tests/CvUploadSection.test.tsx`
- **Files modified:** `frontend/src/components/candidates/CandidateForm.tsx` (add state + render section)
- **Specialist agents:** `veil` (frontend component + tests)
- **No backend, DB, or API changes.**

## Non-goals

- Drag-and-drop upload zone (nice-to-have, not required by the ticket).
- Actual file upload to the server (handled in UT1-010).
- Progress bar or upload status indicator (no network request in this ticket).
