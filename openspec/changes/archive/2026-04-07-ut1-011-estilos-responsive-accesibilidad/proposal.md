## Why

The candidate form and dashboard currently use inline React styles with no responsive design or structured CSS. The UI renders identically on all screen sizes and lacks several WCAG 2.1 AA requirements (`aria-invalid`, `aria-describedby`, sufficient color contrast ratios). This ticket migrates to CSS modules, adds responsive breakpoints, and closes the remaining accessibility gaps so the application is usable on mobile/tablet/desktop and meets compliance standards.

## What Changes

- **Replace inline styles with CSS modules** across all candidate form components, dashboard, and notification — giving each component a co-located `.module.css` file.
- **Add responsive breakpoints**: mobile (< 768px, single-column full-width), tablet (768–1024px, increased margins), desktop (> 1024px, centered max-width ~800px).
- **Enhance accessibility**: add `aria-invalid` and `aria-describedby` to fields with validation errors, ensure all interactive elements have visible focus indicators, verify keyboard-only navigation through the entire form, and guarantee color contrast ≥ 4.5:1.
- **Style polish**: visually differentiated form sections, prominent submit button with hover/focus/disabled states, error messages in red with icon, success messages in green.
- **Add accessibility tests**: verify ARIA attributes on error states, labels on all inputs, keyboard navigation order.

## Capabilities

### New Capabilities

- `form-styles-responsive`: CSS module styles, responsive layout (mobile/tablet/desktop breakpoints), and visual polish for the candidate form and dashboard.
- `form-accessibility`: ARIA enhancement (`aria-invalid`, `aria-describedby`), keyboard navigation, focus indicators, and color contrast compliance (WCAG 2.1 AA).

### Modified Capabilities

_(No existing spec requirements change — the form behavior remains identical. Changes are purely presentational and accessibility-related.)_

## Impact

- **Files**: all components in `frontend/src/components/candidates/*.tsx`, `frontend/src/pages/Dashboard.tsx`, `frontend/src/pages/AddCandidate.tsx`, `frontend/src/components/common/Notification.tsx`.
- **New files**: CSS module files co-located with each component, `frontend/src/tests/Accessibility.test.tsx`.
- **Dependencies**: none added — CSS modules are natively supported by CRA.
- **Agents**: **frontend-developer** for all implementation and tests.
