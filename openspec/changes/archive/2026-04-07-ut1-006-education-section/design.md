## Context

The candidate form (`CandidateForm.tsx`) currently renders only a `PersonalInfoSection`. The form manages state and validation at the form level, passing values/errors/onChange down to each section as props.

The ticket UT1-006 requires adding a dynamic education section where recruiters can add multiple education records and remove them individually. This is the first repeatable/dynamic section in the form, establishing a pattern for future sections (work experience, etc.).

## Goals / Non-Goals

**Goals:**
- Allow recruiters to add/remove multiple education entries dynamically
- Validate required fields (institution, degree, startDate) per education block on submit
- Follow the existing section component pattern (props-driven, form owns state)
- Full test coverage for add, remove, validation, and rendering

**Non-Goals:**
- No backend API integration (frontend-only ticket)
- No drag-and-drop reordering of education entries
- No date range validation (e.g., endDate > startDate) — keep it simple for now
- No inline/real-time validation (validation triggers on form submit, matching existing pattern)

## Decisions

### 1. State management: lift education state to CandidateForm

**Decision:** CandidateForm manages `education: EducationEntry[]` state alongside personal info, same as the existing pattern.

**Rationale:** Keeps form-level validation and submission logic centralized. EducationSection receives values/errors/callbacks as props, matching PersonalInfoSection's pattern.

**Alternative considered:** Local state in EducationSection — rejected because validation must happen at form submit time in CandidateForm.

### 2. Component interface: array-based props

**Decision:** EducationSection receives `entries: EducationEntry[]`, `errors: EducationEntryErrors[]`, and callbacks `onAdd`, `onRemove`, `onChange`.

**Rationale:** Clean separation of concerns. The section component is a controlled component that renders what it's given.

### 3. Entry identification: array index

**Decision:** Use array index to identify entries for onChange/onRemove operations.

**Rationale:** Entries are only manipulated locally (no backend IDs yet). Array index is simple and sufficient. Unique IDs can be added later when API integration is needed.

## Risks / Trade-offs

- **[Array index as key]** Using index as React key can cause unexpected behavior if entries are reordered. Mitigation: entries are only appended/removed (no reorder), so index keys are safe for now.
- **[Growing form state complexity]** Adding education state to CandidateForm increases its size. Mitigation: acceptable for now; can extract to a custom hook if more sections are added.
