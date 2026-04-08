## 1. Backend Setup — `wire`

- [x] 1.1 Add `express.json()` middleware in `backend/src/index.ts` before routes
- [x] 1.2 Create folder structure: `routes/`, `controllers/`, `services/`, `validators/` under `backend/src/`

## 2. Validator — `wire`

- [x] 2.1 Implement `validateCandidate()` in `backend/src/validators/candidateValidator.ts` — validate required fields (firstName, lastName, email), email format, optional phone format, nested education elements (institution, degree, startDate), nested workExperience elements (company, position, startDate). Return array of `{ field, message }` errors.

## 3. Service — `wire`

- [x] 3.1 Implement `createCandidate()` in `backend/src/services/candidateService.ts` — accept validated data, convert date strings to Date objects, use `prisma.candidate.create()` with nested `education: { create }` and `workExperience: { create }`, include both relations in response.

## 4. Controller — `wire`

- [x] 4.1 Implement `addCandidate()` in `backend/src/controllers/candidateController.ts` — call validator, return 400 if errors, call service, catch Prisma P2002 error and return 409, catch unexpected errors and return 500, return 201 with created candidate on success.

## 5. Route Registration — `wire`

- [x] 5.1 Create `backend/src/routes/candidateRoutes.ts` with Express Router mapping `POST /` to the controller
- [x] 5.2 Register the router at `/api/candidates` in `backend/src/index.ts`

## 6. Integration Tests — `wire`

- [x] 6.1 Create `backend/src/tests/candidate.test.ts` with Supertest tests: happy path (201), missing required fields (400), invalid email (400), invalid phone (400), invalid nested education (400), invalid nested workExperience (400), duplicate email (409)
