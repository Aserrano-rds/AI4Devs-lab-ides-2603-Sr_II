## ADDED Requirements

### Requirement: POST /api/candidates creates a candidate with nested relations
The endpoint SHALL accept a JSON body with candidate personal data, optional education array, and optional work experience array. It SHALL persist all data in a single transaction using Prisma nested create, and return the created candidate with all relations and status 201.

#### Scenario: Create candidate with all fields and relations
- **WHEN** a POST request is sent to `/api/candidates` with valid firstName, lastName, email, phone, address, education array, and workExperience array
- **THEN** the server SHALL respond with status 201 and a JSON body containing the created candidate with id, createdAt, updatedAt, and all nested education and workExperience records

#### Scenario: Create candidate with only required fields
- **WHEN** a POST request is sent with only firstName, lastName, and email (no phone, address, education, or workExperience)
- **THEN** the server SHALL respond with status 201 and the created candidate with empty education and workExperience arrays

### Requirement: Server validates required candidate fields
The endpoint SHALL validate that firstName, lastName, and email are present and non-empty strings. If validation fails, it SHALL respond with status 400 and a descriptive error.

#### Scenario: Missing firstName returns 400
- **WHEN** a POST request is sent without firstName (or with empty string)
- **THEN** the server SHALL respond with status 400 and body `{ "error": "Validation failed", "details": [{ "field": "firstName", "message": "..." }] }`

#### Scenario: Missing lastName returns 400
- **WHEN** a POST request is sent without lastName (or with empty string)
- **THEN** the server SHALL respond with status 400 and body `{ "error": "Validation failed", "details": [{ "field": "lastName", "message": "..." }] }`

#### Scenario: Missing email returns 400
- **WHEN** a POST request is sent without email (or with empty string)
- **THEN** the server SHALL respond with status 400 and body `{ "error": "Validation failed", "details": [{ "field": "email", "message": "..." }] }`

### Requirement: Server validates email format
The endpoint SHALL validate that the email field matches a valid email format.

#### Scenario: Invalid email format returns 400
- **WHEN** a POST request is sent with email "not-an-email"
- **THEN** the server SHALL respond with status 400 and details including field "email"

### Requirement: Server validates phone format when provided
If the phone field is provided, the endpoint SHALL validate it matches a reasonable phone format. If invalid, respond with 400.

#### Scenario: Invalid phone format returns 400
- **WHEN** a POST request is sent with phone "abc"
- **THEN** the server SHALL respond with status 400 and details including field "phone"

#### Scenario: Valid phone is accepted
- **WHEN** a POST request is sent with phone "+34 612 345 678"
- **THEN** the phone value SHALL be stored and returned in the response

### Requirement: Server validates nested education array elements
If education array is provided with elements, each element SHALL have institution, degree, and startDate as required fields.

#### Scenario: Education element missing institution returns 400
- **WHEN** a POST request includes an education element without institution
- **THEN** the server SHALL respond with status 400 and details referencing the education field

#### Scenario: Education element missing startDate returns 400
- **WHEN** a POST request includes an education element without startDate
- **THEN** the server SHALL respond with status 400 and details referencing the education field

### Requirement: Server validates nested workExperience array elements
If workExperience array is provided with elements, each element SHALL have company, position, and startDate as required fields.

#### Scenario: WorkExperience element missing company returns 400
- **WHEN** a POST request includes a workExperience element without company
- **THEN** the server SHALL respond with status 400 and details referencing the workExperience field

#### Scenario: WorkExperience element missing startDate returns 400
- **WHEN** a POST request includes a workExperience element without startDate
- **THEN** the server SHALL respond with status 400 and details referencing the workExperience field

### Requirement: Duplicate email returns 409
When a candidate with the same email already exists, the endpoint SHALL respond with status 409.

#### Scenario: Creating candidate with existing email returns 409
- **WHEN** a POST request is sent with an email that already exists in the database
- **THEN** the server SHALL respond with status 409 and body `{ "error": "A candidate with this email already exists" }`

### Requirement: Internal errors return 500
If an unexpected error occurs during processing, the endpoint SHALL respond with status 500.

#### Scenario: Unexpected database error returns 500
- **WHEN** an unexpected error occurs during candidate creation
- **THEN** the server SHALL respond with status 500 and body `{ "error": "Internal server error" }`

### Requirement: POST /api/candidates/:id/cv route is registered
The candidate router SHALL include a POST route at `/:id/cv` that uses the multer upload middleware and delegates to the CV upload controller method.

#### Scenario: CV upload route exists
- **WHEN** a POST request is sent to `/api/candidates/1/cv`
- **THEN** the request SHALL be routed through the upload middleware to the upload controller handler
