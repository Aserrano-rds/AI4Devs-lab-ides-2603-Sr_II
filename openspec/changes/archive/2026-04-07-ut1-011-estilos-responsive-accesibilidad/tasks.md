## 1. CSS Module Setup and Global Cleanup

- [x] 1.1 Clean up unused CRA boilerplate styles in `App.css` and set base styles in `index.css` (box-sizing, font-family, body margin). **Agent: frontend-developer**
- [x] 1.2 Create CSS module files for pages: `Dashboard.module.css`, `AddCandidate.module.css`. Migrate inline styles to CSS classes. Add responsive breakpoints (mobile-first). **Agent: frontend-developer**

## 2. Component CSS Modules — Form Sections

- [x] 2.1 Create `CandidateForm.module.css` — form container with responsive max-width (~800px desktop, centered), section spacing, prominent submit button with hover/focus/disabled states. Migrate inline styles from `CandidateForm.tsx`. **Agent: frontend-developer**
- [x] 2.2 Create `PersonalInfoSection.module.css` — fieldset styling, field layout (full-width mobile, spacing), label/input styling, error message styling (red with icon). Migrate inline styles from `PersonalInfoSection.tsx`. **Agent: frontend-developer**
- [x] 2.3 Create `EducationSection.module.css` — fieldset styling, dynamic entry cards, add/remove button styles, error messages. Migrate inline styles from `EducationSection.tsx`. **Agent: frontend-developer**
- [x] 2.4 Create `WorkExperienceSection.module.css` — fieldset styling, dynamic entry cards, add/remove button styles, error messages. Migrate inline styles from `WorkExperienceSection.tsx`. **Agent: frontend-developer**
- [x] 2.5 Create `CvUploadSection.module.css` — file input styling, upload area, error messages. Migrate inline styles from `CvUploadSection.tsx`. **Agent: frontend-developer**
- [x] 2.6 Create `Notification.module.css` — success (green) and error (red) variants, close button, positioning. Migrate inline styles from `Notification.tsx`. **Agent: frontend-developer**

## 3. Accessibility Enhancements

- [x] 3.1 Add `aria-invalid` and `aria-describedby` attributes to `PersonalInfoSection.tsx` fields — set `aria-invalid="true"` when field has error, `aria-describedby="{fieldName}-error"`, and add `id="{fieldName}-error"` to error message elements. **Agent: frontend-developer**
- [x] 3.2 Add `aria-invalid` and `aria-describedby` to `EducationSection.tsx` fields (indexed: `institution-{idx}-error`, etc.). **Agent: frontend-developer**
- [x] 3.3 Add `aria-invalid` and `aria-describedby` to `WorkExperienceSection.tsx` fields (indexed: `company-{idx}-error`, etc.). **Agent: frontend-developer**
- [x] 3.4 Add `aria-invalid` and `aria-describedby` to `CvUploadSection.tsx` file input. **Agent: frontend-developer**
- [x] 3.5 Add visible `:focus-visible` focus indicators to all interactive elements via CSS modules (inputs, buttons, selects, textareas). Ensure contrast meets AA. **Agent: frontend-developer**
- [x] 3.6 Verify color contrast: error text (`#d32f2f` on white ≥ 4.5:1), success (`#2e7d32` on white ≥ 4.5:1), button text on button background, body text on white. Adjust any failing pairs. **Agent: frontend-developer**

## 4. Accessibility Tests

- [x] 4.1 Create `frontend/src/tests/Accessibility.test.tsx` — test that all form inputs have accessible labels (via `<label>` or `aria-label`). **Agent: frontend-developer**
- [x] 4.2 Add tests verifying `aria-invalid="true"` and `aria-describedby` are set on fields in error state (submit empty form, check attributes). **Agent: frontend-developer**

## 5. Verification

- [x] 5.1 Run full frontend test suite (`npm test`) — all existing and new tests must pass. **Agent: frontend-developer**
