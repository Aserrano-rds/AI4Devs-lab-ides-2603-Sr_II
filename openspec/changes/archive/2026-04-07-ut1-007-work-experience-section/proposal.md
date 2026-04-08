## Why

The candidate form currently captures personal info and education but lacks work experience, which is essential for evaluating candidates. This section completes the core data capture requirements of UT-1.

## What Changes

- New `WorkExperienceSection` component with dynamic add/remove blocks (mirrors `EducationSection` pattern).
- Each block captures: company (required), position (required), description (optional), startDate (required), endDate (optional — null means current job).
- Integration into `CandidateForm.tsx` below the education section, including validation on submit.
- New test file for the component covering rendering, add/remove interactions, and validation.

## Non-goals

- Backend API integration (handled by a separate ticket).
- Styling or responsive design beyond basic inline styles matching existing sections.
- Date range validation (e.g., endDate > startDate) — can be added later.

## Capabilities

### New Capabilities
- `candidate-work-experience-form`: Dynamic work experience section for the candidate form, with add/remove blocks, field validation, and form integration.

### Modified Capabilities
- `candidate-personal-form`: The `CandidateForm.tsx` within this capability's scope gains work experience state management, validation, and rendering.

## Impact

- **Files created:** `WorkExperienceSection.tsx`, `WorkExperienceSection.test.tsx`
- **Files modified:** `CandidateForm.tsx` (new state, validation, section rendering)
- **Specialist agents:** `veil` (frontend component + integration + tests)
