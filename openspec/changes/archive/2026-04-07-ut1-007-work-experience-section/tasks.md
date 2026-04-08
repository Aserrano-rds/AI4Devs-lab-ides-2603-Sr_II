## 1. WorkExperienceSection Component — `frontend-developer`

- [x] 1.1 Create `frontend/src/components/candidates/WorkExperienceSection.tsx` with exported interfaces `WorkExperienceEntry` (company, position, description, startDate, endDate) and `WorkExperienceEntryErrors`
- [x] 1.2 Implement component props (`entries`, `errors`, `onAdd`, `onRemove`, `onChange`) mirroring EducationSection pattern
- [x] 1.3 Render dynamic fieldsets: Empresa (text, required), Cargo (text, required), Descripción (textarea, optional), Fecha de inicio (date, required), Fecha de fin (date, optional), with accessible labels and error display
- [x] 1.4 Render "Añadir Experiencia" button and "Eliminar" button per block

## 2. CandidateForm Integration — `frontend-developer`

- [x] 2.1 Import WorkExperienceSection and its interfaces into CandidateForm.tsx
- [x] 2.2 Add `workExperience` and `workExperienceErrors` state (useState) with empty entry template
- [x] 2.3 Implement `handleAddWorkExperience`, `handleRemoveWorkExperience`, `handleWorkExperienceChange` handlers
- [x] 2.4 Add `validateWorkExperience` function (company, position, startDate required per entry)
- [x] 2.5 Integrate validation into `handleSubmit` — run alongside personal info and education validation
- [x] 2.6 Render WorkExperienceSection below EducationSection and above the submit button

## 3. Tests — `frontend-developer`

- [x] 3.1 Create `frontend/src/tests/WorkExperienceSection.test.tsx`
- [x] 3.2 Test: "Añadir Experiencia" button renders on initial load
- [x] 3.3 Test: Clicking "Añadir Experiencia" adds a block with all fields (Empresa, Cargo, Descripción, Fecha de inicio, Fecha de fin)
- [x] 3.4 Test: Clicking "Eliminar" removes the block
- [x] 3.5 Test: Validation errors appear for empty company, position, and startDate on form submit
- [x] 3.6 Test: Optional fields (description, endDate) do not produce errors when empty

## 4. Verification — `breach`

- [x] 4.1 Run full frontend test suite (`npm test` in frontend/) — all tests pass
- [x] 4.2 Verify TypeScript compilation (`npx tsc --noEmit` in frontend/) — no type errors
