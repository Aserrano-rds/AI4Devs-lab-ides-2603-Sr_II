## ADDED Requirements

### Requirement: Component styles use CSS modules

All candidate form components, dashboard, AddCandidate page, and Notification component SHALL use co-located CSS module files (`*.module.css`) instead of inline styles. Each component SHALL import its styles as a scoped `styles` object.

#### Scenario: CSS module file exists for each styled component
- **WHEN** the project is built
- **THEN** each of the following components has a co-located `.module.css` file: `CandidateForm`, `PersonalInfoSection`, `EducationSection`, `WorkExperienceSection`, `CvUploadSection`, `Dashboard`, `AddCandidate`, `Notification`

#### Scenario: No inline style attributes remain
- **WHEN** inspecting the component TSX files listed above
- **THEN** no `style={{}}` inline style objects are present; all styling uses `className={styles.xxx}` references

### Requirement: Form layout is visually structured

The candidate form SHALL display visually differentiated sections with clear separation between personal info, education, work experience, and CV upload areas.

#### Scenario: Sections are visually separated
- **WHEN** the candidate form renders
- **THEN** each fieldset section has visible borders or background differentiation and consistent spacing between sections

#### Scenario: Submit button is prominent
- **WHEN** the candidate form renders
- **THEN** the submit button has a distinct background color, padding, and is visually prominent
- **AND** the button displays hover, focus, and disabled visual states

### Requirement: Error messages are styled with icon and color

Validation error messages SHALL render in red text with an error indicator icon.

#### Scenario: Error message appearance
- **WHEN** a field has a validation error
- **THEN** the error message text is red (color meeting AA contrast on white background)
- **AND** an error icon (Unicode or CSS-based) is displayed alongside the message

### Requirement: Success notification styled in green

The success notification SHALL render with green styling.

#### Scenario: Success notification appearance
- **WHEN** a success notification is displayed
- **THEN** the notification has a green background/border scheme with sufficient contrast

### Requirement: Responsive layout — mobile

On viewports below 768px, the form SHALL display in a single-column layout with fields at 100% width.

#### Scenario: Mobile viewport layout
- **WHEN** the viewport width is less than 768px
- **THEN** all form fields render at full container width in a single column
- **AND** the form has minimal horizontal padding (≤ 16px per side)

### Requirement: Responsive layout — tablet

On viewports between 768px and 1024px, the form SHALL have increased horizontal margins.

#### Scenario: Tablet viewport layout
- **WHEN** the viewport width is between 768px and 1024px
- **THEN** the form container has horizontal margins that narrow the content area
- **AND** fields remain in a single-column layout

### Requirement: Responsive layout — desktop

On viewports above 1024px, the form SHALL be centered with a maximum width of approximately 800px.

#### Scenario: Desktop viewport layout
- **WHEN** the viewport width is greater than 1024px
- **THEN** the form container is horizontally centered
- **AND** the form container has a max-width of approximately 800px
