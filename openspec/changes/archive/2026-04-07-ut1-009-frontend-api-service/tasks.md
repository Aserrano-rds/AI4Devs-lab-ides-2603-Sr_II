## 1. TypeScript Types (frontend-developer)

- [x] 1.1 Create `frontend/src/types/candidate.ts` with types: `Education`, `WorkExperience`, `Candidate`, `EducationInput`, `WorkExperienceInput`, `CandidateFormData`, and `ApiError` class (extending Error with `status`, `error`, `details` fields). All date fields as `string` to match JSON wire format. Types must match Prisma schema.

## 2. API Service (frontend-developer)

- [x] 2.1 Create `frontend/src/services/candidateService.ts` with configurable `API_BASE_URL` from `process.env.REACT_APP_API_URL` (default `http://localhost:3010`).
- [x] 2.2 Implement `createCandidate(data: CandidateFormData): Promise<Candidate>` — POST JSON to `/api/candidates`, parse response, throw `ApiError` on non-OK status.
- [x] 2.3 Implement `uploadCv(candidateId: number, file: File): Promise<Candidate>` — POST multipart FormData (key `cv`) to `/api/candidates/:id/cv`, parse response, throw `ApiError` on non-OK status.

## 3. Unit Tests (frontend-developer)

- [x] 3.1 Create `frontend/src/tests/candidateService.test.ts` with tests mocking global `fetch`:
  - Happy path: `createCandidate` sends correct request and returns parsed Candidate
  - Happy path: `uploadCv` sends FormData with file and returns updated Candidate
  - Error: `createCandidate` with 400 response throws `ApiError` with details
  - Error: `createCandidate` with 409 response throws `ApiError` for duplicate email
  - Error: 500 response throws `ApiError` with server error message
  - Network failure propagates as standard Error (not ApiError)
  - Base URL uses `REACT_APP_API_URL` when set
