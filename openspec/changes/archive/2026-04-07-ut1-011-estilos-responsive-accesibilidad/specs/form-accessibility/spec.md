## ADDED Requirements

### Requirement: Fields with errors have aria-invalid

All form inputs that are in an error state SHALL have the `aria-invalid="true"` attribute set.

#### Scenario: aria-invalid on invalid field
- **WHEN** a form field fails validation
- **THEN** the input element has `aria-invalid="true"`

#### Scenario: aria-invalid removed on valid field
- **WHEN** a form field passes validation (or has not been validated yet)
- **THEN** the input element does not have `aria-invalid="true"`

### Requirement: Error messages linked via aria-describedby

Each form field's error message SHALL be linked to the field via `aria-describedby` pointing to the error element's `id`.

#### Scenario: aria-describedby references error message
- **WHEN** a form field has a validation error displayed
- **THEN** the input element has `aria-describedby="{fieldName}-error"`
- **AND** the error message element has `id="{fieldName}-error"`

#### Scenario: aria-describedby not present when no error
- **WHEN** a form field has no validation error
- **THEN** the input element does not have an `aria-describedby` attribute referencing an error

### Requirement: Visible focus indicators on interactive elements

All interactive elements (inputs, buttons, selects, textareas, links) SHALL have a visible focus indicator when focused via keyboard.

#### Scenario: Focus ring on keyboard navigation
- **WHEN** a user tabs to an interactive element
- **THEN** a visible focus ring (outline or border) appears around the element
- **AND** the focus indicator has sufficient contrast against the background

### Requirement: Full keyboard navigation

The entire candidate form SHALL be navigable and operable using only the keyboard.

#### Scenario: Tab order through form
- **WHEN** a user presses Tab repeatedly starting from the first form field
- **THEN** focus moves through all fields, buttons, and interactive elements in a logical top-to-bottom, left-to-right order

#### Scenario: Add/remove entries via keyboard
- **WHEN** a user focuses on an "Añadir" or "Eliminar" button in education or work experience sections
- **AND** presses Enter or Space
- **THEN** the corresponding add/remove action is triggered

### Requirement: Color contrast meets WCAG 2.1 AA

All text content SHALL meet the WCAG 2.1 AA minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.

#### Scenario: Body text contrast
- **WHEN** normal-size text is rendered
- **THEN** the contrast ratio between text color and background is at least 4.5:1

#### Scenario: Error text contrast
- **WHEN** error message text is rendered on its background
- **THEN** the contrast ratio is at least 4.5:1

#### Scenario: Button text contrast
- **WHEN** button text is rendered in all states (default, hover, focus, disabled)
- **THEN** the contrast ratio between text and button background is at least 4.5:1

### Requirement: Accessibility tests

The project SHALL include automated tests that verify accessibility attributes.

#### Scenario: Test labels on all inputs
- **WHEN** the accessibility test suite runs
- **THEN** every visible form input has an associated accessible label (via `<label>` with `htmlFor` or `aria-label`)

#### Scenario: Test ARIA attributes on error state
- **WHEN** the accessibility test suite runs with a field in error state
- **THEN** the field has `aria-invalid="true"` and `aria-describedby` pointing to the error message
