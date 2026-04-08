## Why

The frontend currently has no service layer to communicate with the backend API. Components would need to make raw HTTP calls directly, coupling UI logic to transport details. A dedicated API service layer is needed to encapsulate HTTP communication, provide typed interfaces consistent with the backend contract, and propagate server errors in a structured way that the UI can handle.

## What Changes

- Create a typed API service (`candidateService.ts`) exposing `createCandidate` and `uploadCv` functions
- Define TypeScript types (`candidate.ts`) matching the backend's Prisma models and API error structure
- Configure base URL via `REACT_APP_API_URL` environment variable (default `http://localhost:3010`)
- Implement structured error propagation with typed `ApiError` exceptions
- Add unit tests mocking fetch calls

## Capabilities

### New Capabilities
- `frontend-candidate-api`: Frontend service layer encapsulating HTTP calls to the candidate API endpoints (POST /api/candidates, POST /api/candidates/:id/cv) with typed request/response interfaces and structured error handling.

### Modified Capabilities
_(none)_

## Impact

- **New files:** `frontend/src/services/candidateService.ts`, `frontend/src/types/candidate.ts`, `frontend/src/tests/candidateService.test.ts`
- **API contract:** Types must stay consistent with backend models (Candidate, Education, WorkExperience) and error shapes (`{ error, details? }`)
- **Dependencies:** No new npm dependencies (uses native `fetch`)
- **Specialist agents:** `frontend-developer` (project-specific frontend agent)

## Non-goals

- No state management (Redux, Context) integration — that belongs to the form/page components
- No retry logic or request caching
- No authentication headers or interceptors (not yet required)
- No modifications to the backend API
