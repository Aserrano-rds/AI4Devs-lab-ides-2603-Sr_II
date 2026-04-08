## Context

The Prisma models (Candidate, Education, WorkExperience) and migrations are in place from UT1-001. The Express server exists at `backend/src/index.ts` but has no routes beyond the root `/`. No JSON body parsing middleware is registered yet. The backend follows a layered architecture: routes -> controllers -> services -> Prisma.

## Goals / Non-Goals

**Goals:**
- Implement `POST /api/candidates` with full validation and nested relation creation.
- Establish the layered backend pattern (routes, controllers, services, validators) for reuse by future endpoints.
- Return appropriate HTTP status codes: 201 (created), 400 (validation), 409 (duplicate email), 500 (internal).
- Write integration tests covering happy path, validation errors, and duplicate email.

**Non-Goals:**
- GET/PUT/DELETE endpoints for candidates (future tickets).
- File upload for CV (cvFilePath stays null for now).
- Authentication or authorization.
- Pagination or filtering.
- Frontend integration (handled by UT1-003).

## Decisions

### D1: Validation approach — manual validator functions
Use a custom `candidateValidator.ts` with pure functions instead of a validation library (e.g., Joi, Zod). Rationale: the validation rules are simple, the project has no validation library installed, and this avoids adding a dependency for a handful of rules. If validation complexity grows, migrate to Zod later.

### D2: Layered file structure
```
backend/src/
  routes/candidateRoutes.ts      — Express Router, maps HTTP -> controller
  controllers/candidateController.ts — Orchestrates validation -> service -> response
  services/candidateService.ts   — Business logic + Prisma queries
  validators/candidateValidator.ts — Pure validation functions
```
The controller catches validation errors and Prisma errors (P2002 for unique constraint) and maps them to appropriate HTTP responses.

### D3: Prisma nested create
Use `prisma.candidate.create()` with nested `education: { create: [...] }` and `workExperience: { create: [...] }` to create the candidate and relations in a single transaction. Include both relations in the response via `include`.

### D4: Date handling
Accept date strings in ISO 8601 format (e.g., `"2015-09-01"`) from the API. Convert to `Date` objects before passing to Prisma. Null/undefined endDate values are allowed for ongoing education or current positions.

### D5: Error response format
```json
{ "error": "Validation failed", "details": [{ "field": "email", "message": "..." }] }
```
For 409: `{ "error": "A candidate with this email already exists" }`
For 500: `{ "error": "Internal server error" }`

### D6: Register JSON middleware
Add `app.use(express.json())` in `index.ts` before routes. This is currently missing and required for body parsing.

## Risks / Trade-offs

- **Manual validation** requires maintaining validation logic by hand. Acceptable for this scope; revisit if more endpoints with complex validation are added.
- **No auth** means the endpoint is open. Acceptable for MVP; auth will be a separate ticket.
- **Phone format validation** is kept simple (regex for basic international format). Not a phone number library — edge cases may pass through.
