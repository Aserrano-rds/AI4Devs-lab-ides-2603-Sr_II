## 1. Types and Interfaces — `frontend-developer`

- [x] 1.1 Define `EducationEntry` interface (institution, degree, fieldOfStudy, startDate, endDate) and `EducationEntryErrors` interface in `EducationSection.tsx`

## 2. EducationSection Component — `frontend-developer`

- [x] 2.1 Create `frontend/src/components/candidates/EducationSection.tsx` as a controlled component receiving entries, errors, onAdd, onRemove, onChange props
- [x] 2.2 Render "Añadir Educación" button that calls onAdd
- [x] 2.3 Render each education entry as a fieldset with labeled inputs for Institución, Título, Campo de estudio, Fecha de inicio, Fecha de fin
- [x] 2.4 Mark required fields (institution, degree, startDate) with aria-required="true"
- [x] 2.5 Render "Eliminar" button per entry that calls onRemove with the entry index
- [x] 2.6 Display inline validation errors from the errors prop next to each field

## 3. CandidateForm Integration — `frontend-developer`

- [x] 3.1 Add education state (`EducationEntry[]`) and education errors state to CandidateForm
- [x] 3.2 Implement handleAddEducation, handleRemoveEducation, handleEducationChange callbacks
- [x] 3.3 Add education validation in the form's validate function: for each entry, institution/degree/startDate are required
- [x] 3.4 Render EducationSection between PersonalInfoSection and the submit button, passing state and callbacks

## 4. Tests — `frontend-developer`

- [x] 4.1 Create `frontend/src/tests/EducationSection.test.tsx`
- [x] 4.2 Test: "Añadir Educación" button renders on initial load
- [x] 4.3 Test: clicking "Añadir Educación" adds an education block with all five fields
- [x] 4.4 Test: clicking "Eliminar" removes the correct education block
- [x] 4.5 Test: required field validation errors appear on submit when institution/degree/startDate are empty
- [x] 4.6 Test: optional fields (fieldOfStudy, endDate) do not show errors when empty
- [x] 4.7 Test: form with no education entries passes validation

## 5. Verification — `breach`

- [x] 5.1 Run full frontend test suite and verify all tests pass
- [x] 5.2 Run TypeScript type-check and verify no errors
