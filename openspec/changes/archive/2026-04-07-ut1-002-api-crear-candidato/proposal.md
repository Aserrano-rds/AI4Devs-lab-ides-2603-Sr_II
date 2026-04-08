## Why

The LTI system needs an API endpoint to create candidates with their education and work experience data. The Prisma data model (Candidate, Education, WorkExperience) already exists from UT1-001, but there is no HTTP interface to persist candidate data. This is a prerequisite for the frontend candidate form (UT1-003).

## What Changes

- Add `POST /api/candidates` endpoint that accepts candidate personal data, education history, and work experience in a single request.
- Implement server-side validation: required fields (firstName, lastName, email), email format, optional phone format, and nested array element validation.
- Return 201 with the created candidate (including relations), 400 for validation errors, 409 for duplicate email, 500 for internal errors.
- Establish the backend layered architecture: routes -> controllers -> services -> Prisma.

## Capabilities

### New Capabilities
- `candidate-api`: REST API for creating candidates with nested education and work experience data, including server-side validation and error handling.

### Modified Capabilities
_(none)_

## Impact

- **New files:** `candidateRoutes.ts`, `candidateController.ts`, `candidateService.ts`, `candidateValidator.ts`, `candidate.test.ts`
- **Modified files:** `backend/src/index.ts` (register route, add `express.json()` middleware)
- **APIs:** New `POST /api/candidates` endpoint
- **Dependencies:** Prisma Client (already installed), Supertest (already installed for tests)
- **Specialist agents:** `wire` (backend implementation), `breach` (QA verification)
