### Requirement: Personal info section renders all fields with accessible labels
The PersonalInfoSection component SHALL render input fields for firstName, lastName, email, phone, and address, each with a visible `<label>` element properly associated via `htmlFor`/`id`.

#### Scenario: All five fields are rendered
- **WHEN** the PersonalInfoSection component is rendered
- **THEN** the page SHALL contain input elements for firstName, lastName, email, phone, and a textarea for address, each with an associated label

#### Scenario: Labels are accessible
- **WHEN** a screen reader accesses the form
- **THEN** each field SHALL be findable by its accessible role and label name (e.g., getByRole('textbox', { name: /nombre/i }))

### Requirement: Required fields show validation errors when empty on submit
The form SHALL validate that firstName, lastName, and email are non-empty when the user attempts to submit. If any required field is empty, an inline error message SHALL appear next to that field.

#### Scenario: Empty firstName shows error on submit
- **WHEN** the user submits the form with firstName empty
- **THEN** an error message indicating firstName is required SHALL be displayed

#### Scenario: Empty lastName shows error on submit
- **WHEN** the user submits the form with lastName empty
- **THEN** an error message indicating lastName is required SHALL be displayed

#### Scenario: Empty email shows error on submit
- **WHEN** the user submits the form with email empty
- **THEN** an error message indicating email is required SHALL be displayed

### Requirement: Email field validates format
The form SHALL validate that the email field contains a valid email format. If the format is invalid, an inline error message SHALL appear.

#### Scenario: Invalid email shows format error
- **WHEN** the user enters "not-an-email" in the email field and submits
- **THEN** an error message indicating invalid email format SHALL be displayed

#### Scenario: Valid email passes validation
- **WHEN** the user enters "user@example.com" in the email field and submits
- **THEN** no email validation error SHALL be displayed

### Requirement: Optional fields do not generate errors when empty
The phone and address fields SHALL NOT produce validation errors when left empty on form submission.

#### Scenario: Empty phone does not show error
- **WHEN** the user submits the form with phone empty but all required fields filled
- **THEN** no validation error SHALL appear for the phone field

#### Scenario: Empty address does not show error
- **WHEN** the user submits the form with address empty but all required fields filled
- **THEN** no validation error SHALL appear for the address field

### Requirement: CandidateForm integrates PersonalInfoSection into AddCandidate page
The CandidateForm component SHALL be rendered inside the AddCandidate page at `/candidates/add`. The form SHALL render the PersonalInfoSection, the EducationSection, and the WorkExperienceSection, with EducationSection appearing below PersonalInfoSection and WorkExperienceSection appearing below EducationSection.

#### Scenario: AddCandidate page shows the form with all sections
- **WHEN** the user navigates to `/candidates/add`
- **THEN** the page SHALL display the CandidateForm with the PersonalInfoSection fields, followed by the EducationSection, followed by the WorkExperienceSection

#### Scenario: Work experience section appears below education
- **WHEN** the CandidateForm is rendered
- **THEN** the WorkExperienceSection SHALL appear after the EducationSection and before the submit button

#### Scenario: Form submit validates all sections
- **WHEN** the user submits the form
- **THEN** validation SHALL run for personal info, education, and work experience sections simultaneously, displaying all errors

### Requirement: Form fields update state on user input
Each field in PersonalInfoSection SHALL update its corresponding value in the form state when the user types.

#### Scenario: Typing in firstName updates state
- **WHEN** the user types "Juan" in the firstName field
- **THEN** the field value SHALL reflect "Juan"

#### Scenario: Typing in email updates state
- **WHEN** the user types "juan@test.com" in the email field
- **THEN** the field value SHALL reflect "juan@test.com"
