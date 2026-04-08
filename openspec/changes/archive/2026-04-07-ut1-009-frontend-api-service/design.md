## Context

The backend exposes two candidate endpoints:
- `POST /api/candidates` — creates a candidate with nested education and work experience (returns 201 with full object, or 400/409/500 errors)
- `POST /api/candidates/:id/cv` — uploads a CV file via multipart form data (returns 200 with updated candidate, or 400/404/500 errors)

The frontend has no service layer yet. Components will need a clean, typed API to call these endpoints without dealing with `fetch` details directly.

Error responses from the backend follow the shape `{ error: string, details?: Array<{ field: string, message: string }> }`.

## Goals / Non-Goals

**Goals:**
- Provide `createCandidate(data)` and `uploadCv(candidateId, file)` functions with full TypeScript typing
- Define frontend types (`Candidate`, `Education`, `WorkExperience`, `CandidateFormData`, `ApiError`) consistent with the Prisma schema and backend error shape
- Configurable base URL via `REACT_APP_API_URL` (default `http://localhost:3010`)
- Structured error handling: parse backend error responses and throw typed `ApiError` exceptions
- Testable: all HTTP calls use native `fetch`, easily mockable in tests

**Non-Goals:**
- No state management integration
- No retry/caching logic
- No auth headers or request interceptors
- No backend changes

## Decisions

### Use native `fetch` instead of axios
The project has no existing HTTP client library. Using native `fetch` avoids adding a dependency for two simple calls. If more endpoints are added later, axios can be introduced then.

### Types file separate from service
Types go in `frontend/src/types/candidate.ts`, service in `frontend/src/services/candidateService.ts`. This keeps type definitions reusable by components without importing the service.

### `ApiError` as a custom Error class
`ApiError` extends `Error` with `status`, `error` (message from server), and optional `details` (validation field errors). This lets components use `instanceof ApiError` to distinguish server errors from network errors.

### Date fields as strings in frontend types
The backend returns dates as ISO strings in JSON. Frontend types use `string` for date fields rather than `Date` to match the wire format. Components can parse to `Date` when needed.

### `CandidateFormData` mirrors input, `Candidate` mirrors response
`CandidateFormData` contains only the fields the user submits (no `id`, `createdAt`, etc.). `Candidate` includes all server-generated fields. This keeps the form contract separate from the response contract.

## Risks / Trade-offs

- **No request cancellation:** If a component unmounts mid-request, the promise still resolves. This is acceptable for MVP; AbortController can be added later if needed.
- **No offline handling:** Network failures throw generic `Error` (not `ApiError`). Components should distinguish between `ApiError` (server responded) and `Error` (network/unknown).
- **Type drift:** If backend models change, frontend types must be updated manually. No codegen is set up. The spec tests help catch mismatches.
