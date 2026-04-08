## ADDED Requirements

### Requirement: Form submits candidate data to API
The CandidateForm SHALL call `createCandidate()` with the form data when the user submits a valid form. If a CV file is selected, the form SHALL then call `uploadCv()` with the newly created candidate's ID and the file.

#### Scenario: Successful submission without CV
- **WHEN** user fills valid personal info, education, and work experience, and submits the form
- **THEN** the system calls `createCandidate()` with the form data and displays the success notification

#### Scenario: Successful submission with CV
- **WHEN** user fills valid form data, attaches a CV file, and submits the form
- **THEN** the system calls `createCandidate()` first, then calls `uploadCv()` with the returned candidate ID and the file, and displays the success notification

#### Scenario: Client validation prevents submission
- **WHEN** user submits the form with invalid data (missing required fields, invalid email)
- **THEN** the system SHALL NOT call the API and SHALL display field-level validation errors

### Requirement: Loading state during submission
The form SHALL disable the submit button and display a loading indicator while the API request is in flight. This MUST prevent double submissions.

#### Scenario: Button disabled during submission
- **WHEN** user submits a valid form
- **THEN** the submit button becomes disabled and shows loading text until the request completes

#### Scenario: Double submit prevention
- **WHEN** user clicks submit while a request is already in progress
- **THEN** the second click has no effect (button is disabled)

### Requirement: Post-success redirect to Dashboard
After a successful submission and notification display, the form SHALL navigate the user to the Dashboard route (`/`).

#### Scenario: Redirect after success
- **WHEN** candidate creation (and optional CV upload) succeeds
- **THEN** the system displays the success notification and navigates to `/` after a brief delay

### Requirement: Server validation errors mapped to fields
When the API returns a 400 status with field-level error details, the form SHALL map those errors to the corresponding form fields.

#### Scenario: Server returns field validation errors
- **WHEN** the API responds with status 400 and a details array containing field-level errors
- **THEN** the form displays each error message next to its corresponding field

### Requirement: Duplicate email error handling
When the API returns a 409 status, the form SHALL display a specific notification about duplicate email.

#### Scenario: Duplicate email detected
- **WHEN** the API responds with status 409
- **THEN** the system displays an error notification with message "Ya existe un candidato con este correo electr\u00f3nico"

### Requirement: Server error handling
When the API returns a 500 status, the form SHALL display a generic retry message.

#### Scenario: Internal server error
- **WHEN** the API responds with status 500
- **THEN** the system displays an error notification with message "Error del servidor. Por favor, int\u00e9ntelo de nuevo m\u00e1s tarde."

### Requirement: Network error handling
When the fetch request fails due to a network error (no response), the form SHALL display a connection error message.

#### Scenario: Network failure
- **WHEN** the fetch request throws a TypeError (network failure)
- **THEN** the system displays an error notification with message "Error de conexi\u00f3n. Verifique su conexi\u00f3n a internet."
