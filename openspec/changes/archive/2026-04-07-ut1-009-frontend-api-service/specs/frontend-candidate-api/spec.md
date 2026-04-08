## ADDED Requirements

### Requirement: createCandidate sends POST to /api/candidates and returns typed Candidate
The `createCandidate` function SHALL accept a `CandidateFormData` object, send a POST request to `{baseUrl}/api/candidates` with JSON body and `Content-Type: application/json` header, and return a `Promise<Candidate>` with the parsed response.

#### Scenario: Successful candidate creation
- **WHEN** `createCandidate` is called with valid form data
- **THEN** it SHALL send a POST to `/api/candidates` with JSON-serialized body and return the parsed `Candidate` object from the 201 response

#### Scenario: Candidate creation with only required fields
- **WHEN** `createCandidate` is called with only firstName, lastName, and email
- **THEN** it SHALL send the request and return the candidate with empty education and workExperience arrays

### Requirement: uploadCv sends multipart POST to /api/candidates/:id/cv and returns typed Candidate
The `uploadCv` function SHALL accept a `candidateId` (number) and a `File` object, send a POST request to `{baseUrl}/api/candidates/{candidateId}/cv` with the file in a `FormData` under the key `cv`, and return a `Promise<Candidate>` with the updated candidate.

#### Scenario: Successful CV upload
- **WHEN** `uploadCv` is called with a valid candidateId and File
- **THEN** it SHALL send a multipart POST with the file as FormData and return the updated `Candidate` with `cvFilePath` populated

### Requirement: Base URL is configurable via environment variable
The service SHALL use `process.env.REACT_APP_API_URL` as the base URL for all requests. If the environment variable is not set, it SHALL default to `http://localhost:3010`.

#### Scenario: Custom API URL
- **WHEN** `REACT_APP_API_URL` is set to `https://api.example.com`
- **THEN** requests SHALL be sent to `https://api.example.com/api/candidates`

#### Scenario: Default API URL
- **WHEN** `REACT_APP_API_URL` is not set
- **THEN** requests SHALL be sent to `http://localhost:3010/api/candidates`

### Requirement: Server error responses are thrown as typed ApiError
When the server responds with a non-OK status (4xx or 5xx), the service SHALL parse the JSON response body and throw an `ApiError` instance containing `status` (HTTP status code), `error` (error message string from server), and optionally `details` (array of `{ field: string, message: string }` for validation errors).

#### Scenario: Validation error (400) throws ApiError with details
- **WHEN** `createCandidate` is called with invalid data and the server responds 400 with `{ "error": "Validation failed", "details": [...] }`
- **THEN** the function SHALL throw an `ApiError` with `status: 400`, `error: "Validation failed"`, and the `details` array

#### Scenario: Duplicate email (409) throws ApiError
- **WHEN** `createCandidate` is called with a duplicate email and the server responds 409 with `{ "error": "A candidate with this email already exists" }`
- **THEN** the function SHALL throw an `ApiError` with `status: 409` and `error: "A candidate with this email already exists"`

#### Scenario: Server error (500) throws ApiError
- **WHEN** the server responds with 500 and `{ "error": "Internal server error" }`
- **THEN** the function SHALL throw an `ApiError` with `status: 500` and `error: "Internal server error"`

### Requirement: Network errors propagate as standard Error
If `fetch` itself throws (network failure, DNS error, etc.), the service SHALL let the error propagate without wrapping it in `ApiError`. This allows consumers to distinguish server errors (`instanceof ApiError`) from network errors.

#### Scenario: Network failure
- **WHEN** `fetch` throws a TypeError due to network failure
- **THEN** the error SHALL propagate as-is (not wrapped in ApiError)

### Requirement: TypeScript types match backend contract
The following types SHALL be defined in `frontend/src/types/candidate.ts`:

- `Education`: `{ id: number, institution: string, degree: string, fieldOfStudy: string, startDate: string, endDate: string | null, candidateId: number }`
- `WorkExperience`: `{ id: number, company: string, position: string, description: string | null, startDate: string, endDate: string | null, candidateId: number }`
- `Candidate`: `{ id: number, firstName: string, lastName: string, email: string, phone: string, address: string, cvFilePath: string | null, createdAt: string, updatedAt: string, education: Education[], workExperience: WorkExperience[] }`
- `CandidateFormData`: `{ firstName: string, lastName: string, email: string, phone?: string, address?: string, education?: EducationInput[], workExperience?: WorkExperienceInput[] }`
- `EducationInput`: `{ institution: string, degree: string, fieldOfStudy?: string, startDate: string, endDate?: string }`
- `WorkExperienceInput`: `{ company: string, position: string, description?: string, startDate: string, endDate?: string }`
- `ApiError` (class extending Error): `{ status: number, error: string, details?: Array<{ field: string, message: string }> }`

#### Scenario: Types are consistent with Prisma schema
- **WHEN** the Candidate type is compared to the Prisma Candidate model
- **THEN** all fields SHALL correspond (with dates as ISO strings instead of DateTime)
