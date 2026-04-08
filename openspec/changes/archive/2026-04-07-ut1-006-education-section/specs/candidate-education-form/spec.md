## ADDED Requirements

### Requirement: Education section renders an "Add Education" button
The EducationSection component SHALL render a button labeled "Añadir Educación" that allows the recruiter to add a new education entry.

#### Scenario: Button is visible on initial render
- **WHEN** the EducationSection component is rendered with zero entries
- **THEN** the page SHALL display a button with accessible name matching /añadir educación/i

### Requirement: Clicking "Add Education" adds a new education block
Clicking the "Añadir Educación" button SHALL append a new empty education entry block to the form.

#### Scenario: First education block is added
- **WHEN** the user clicks "Añadir Educación"
- **THEN** a new education block SHALL appear containing input fields for institution, degree, fieldOfStudy, startDate, and endDate

#### Scenario: Multiple education blocks can be added
- **WHEN** the user clicks "Añadir Educación" three times
- **THEN** three education blocks SHALL be rendered, each with all five fields

### Requirement: Each education block contains the required fields
Each education entry block SHALL render five fields: institution (text, required), degree (text, required), fieldOfStudy (text, optional), startDate (date, required), and endDate (date, optional).

#### Scenario: Fields are rendered with accessible labels
- **WHEN** an education block is rendered
- **THEN** the block SHALL contain labeled inputs for "Institución", "Título", "Campo de estudio", "Fecha de inicio", and "Fecha de fin"

#### Scenario: Required fields are marked as aria-required
- **WHEN** an education block is rendered
- **THEN** the institution, degree, and startDate inputs SHALL have aria-required="true"

### Requirement: Each education block has a "Remove" button
Each education entry block SHALL include a button to remove that specific entry from the list.

#### Scenario: Remove button is present on each block
- **WHEN** two education blocks are rendered
- **THEN** each block SHALL have a button with accessible name matching /eliminar/i

#### Scenario: Clicking remove deletes the specific block
- **WHEN** the user has two education blocks and clicks "Eliminar" on the first one
- **THEN** only one education block SHALL remain, and it SHALL contain the data from the second entry

### Requirement: Education fields update state on user input
Each field in an education entry SHALL update its corresponding value in the form state when the user types or selects a value.

#### Scenario: Typing in institution updates state
- **WHEN** the user types "MIT" in the institution field of the first education block
- **THEN** the institution field value SHALL reflect "MIT"

#### Scenario: Selecting a start date updates state
- **WHEN** the user selects a date in the startDate field
- **THEN** the startDate field value SHALL reflect the selected date

### Requirement: Required education fields show validation errors on submit
When the form is submitted, each education entry SHALL be validated. If institution, degree, or startDate is empty, an inline error message SHALL appear next to that field.

#### Scenario: Empty institution shows error on submit
- **WHEN** the user adds an education block, leaves institution empty, and submits the form
- **THEN** an error message indicating institution is required SHALL be displayed

#### Scenario: Empty degree shows error on submit
- **WHEN** the user adds an education block, leaves degree empty, and submits the form
- **THEN** an error message indicating degree is required SHALL be displayed

#### Scenario: Empty startDate shows error on submit
- **WHEN** the user adds an education block, leaves startDate empty, and submits the form
- **THEN** an error message indicating startDate is required SHALL be displayed

#### Scenario: Optional fields do not show errors when empty
- **WHEN** the user adds an education block, fills institution/degree/startDate, leaves fieldOfStudy and endDate empty, and submits
- **THEN** no validation errors SHALL appear for fieldOfStudy or endDate

### Requirement: Form with no education entries passes validation
When no education entries exist, the form SHALL pass education validation without errors.

#### Scenario: No education blocks, form submits successfully
- **WHEN** the user submits the form without adding any education entries (and personal info is valid)
- **THEN** no education-related validation errors SHALL appear
