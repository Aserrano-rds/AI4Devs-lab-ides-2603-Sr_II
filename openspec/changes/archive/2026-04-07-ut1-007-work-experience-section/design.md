## Context

The candidate form (`CandidateForm.tsx`) currently renders two sections: `PersonalInfoSection` and `EducationSection`. The education section already implements the dynamic add/remove pattern with per-entry validation. The work experience section follows the same pattern, adding fields specific to employment history.

Existing pattern in `EducationSection.tsx`:
- Exported interfaces for entry data and entry errors
- Props: `entries`, `errors`, `onAdd`, `onRemove`, `onChange`
- State managed in parent `CandidateForm` via `useState`
- Validation runs on submit alongside other sections

## Goals / Non-Goals

**Goals:**
- Implement `WorkExperienceSection` component following the same architecture as `EducationSection`
- Integrate state, validation, and rendering into `CandidateForm`
- Provide full test coverage (render, add, remove, validation)

**Non-Goals:**
- Backend API submission (future ticket)
- Styling beyond inline styles matching existing sections
- Date range cross-validation (endDate > startDate)
- "Current job" checkbox UI — null endDate is sufficient

## Decisions

### Mirror EducationSection architecture
**Decision:** Follow the exact same component pattern — exported interfaces, lifted state, parent-driven validation.
**Rationale:** Consistency reduces cognitive load. The pattern is proven and tested. No reason to introduce a different approach for a structurally identical section.
**Alternative considered:** Form library (react-hook-form) — rejected because the rest of the form doesn't use one, and introducing it for a single section would create inconsistency.

### Optional endDate represented as empty string
**Decision:** Use `''` (empty string) for "no end date" in form state, matching how `EducationSection` handles optional dates.
**Rationale:** Consistent with existing date handling. The empty string maps naturally to an empty date input. Conversion to `null` happens at API submission time (future ticket).

### Validation on submit only
**Decision:** Validate work experience entries in the `handleSubmit` flow, same as education.
**Rationale:** Matches existing UX pattern. Inline/real-time validation can be added later across all sections simultaneously.

## Risks / Trade-offs

- **Growing CandidateForm complexity** — The form component manages state for 3 sections now. If more sections are added, consider extracting to a reducer or form context. For now, the pattern is manageable.
  - Mitigation: Track as tech debt if a 4th section is needed.
- **No accessibility audit** — Inline styles and basic HTML. Sufficient for current stage but not production-ready.
  - Mitigation: Out of scope per non-goals; revisit in a dedicated UX ticket.
