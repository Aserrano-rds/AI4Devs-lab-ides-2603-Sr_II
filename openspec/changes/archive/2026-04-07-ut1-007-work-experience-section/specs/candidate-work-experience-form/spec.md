## ADDED Requirements

### Requirement: Work experience section renders add button
The WorkExperienceSection component SHALL render a button labeled "Añadir Experiencia" that allows the user to add new work experience blocks.

#### Scenario: Add button is visible on initial render
- **WHEN** the WorkExperienceSection component is rendered with no entries
- **THEN** the page SHALL display a button with text "Añadir Experiencia"

### Requirement: Adding a work experience block renders all fields
When the user clicks "Añadir Experiencia", a new block SHALL appear containing fields for company, position, description, startDate, and endDate.

#### Scenario: Clicking add button creates a block with all fields
- **WHEN** the user clicks "Añadir Experiencia"
- **THEN** a new fieldset SHALL appear containing: a text input for "Empresa", a text input for "Cargo", a textarea for "Descripción", a date input for "Fecha de inicio", and a date input for "Fecha de fin"

#### Scenario: Each field has an accessible label
- **WHEN** a work experience block is rendered
- **THEN** each field SHALL have an associated `<label>` element via `htmlFor`/`id`

### Requirement: Removing a work experience block
Each work experience block SHALL include a "Eliminar" button that removes that block from the form.

#### Scenario: Clicking remove deletes the block
- **WHEN** the user has one work experience block and clicks "Eliminar"
- **THEN** the block SHALL be removed and no work experience blocks SHALL be visible

#### Scenario: Removing one block preserves others
- **WHEN** the user has two work experience blocks and clicks "Eliminar" on the first
- **THEN** one block SHALL remain with its data intact

### Requirement: Required field validation within work experience blocks
When the form is submitted, each work experience block SHALL validate that company, position, and startDate are non-empty. If any required field is empty, an inline error message SHALL appear.

#### Scenario: Empty company shows error on submit
- **WHEN** the user adds a work experience block, leaves company empty, and submits the form
- **THEN** an error message "La empresa es obligatoria" SHALL be displayed

#### Scenario: Empty position shows error on submit
- **WHEN** the user adds a work experience block, leaves position empty, and submits the form
- **THEN** an error message "El cargo es obligatorio" SHALL be displayed

#### Scenario: Empty startDate shows error on submit
- **WHEN** the user adds a work experience block, leaves startDate empty, and submits the form
- **THEN** an error message "La fecha de inicio es obligatoria" SHALL be displayed

#### Scenario: Optional fields do not generate errors when empty
- **WHEN** the user adds a work experience block, fills company, position, and startDate, leaves description and endDate empty, and submits
- **THEN** no validation errors SHALL appear for the work experience block

### Requirement: Work experience fields update on user input
Each field in a work experience block SHALL update its value when the user types or selects a value.

#### Scenario: Typing in company updates the field
- **WHEN** the user types "Acme Corp" in the company field
- **THEN** the field value SHALL reflect "Acme Corp"

#### Scenario: Selecting a start date updates the field
- **WHEN** the user selects "2023-01-15" in the startDate field
- **THEN** the field value SHALL reflect "2023-01-15"
