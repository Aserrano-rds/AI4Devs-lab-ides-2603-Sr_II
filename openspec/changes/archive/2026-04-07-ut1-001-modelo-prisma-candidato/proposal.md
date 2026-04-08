## Why

The LTI system currently has no data model for candidates. Without Candidate, Education, and WorkExperience models, no candidate-related features (ingestion, listing, pipeline tracking) can be built. This is the foundational, bloqueante ticket for User Story UT-1.

## What Changes

- Add a `Candidate` Prisma model with personal data fields: `firstName`, `lastName`, `email` (unique), `phone`, `address`, `cvFilePath` (optional), plus timestamps.
- Add an `Education` Prisma model (many-per-candidate): `institution`, `degree`, `fieldOfStudy`, `startDate`, `endDate` (optional).
- Add a `WorkExperience` Prisma model (many-per-candidate): `company`, `position`, `description` (optional), `startDate`, `endDate` (optional).
- Configure cascade-delete relations from Candidate to Education and WorkExperience.
- Generate and apply the initial migration.
- Regenerate Prisma Client.

## Capabilities

### New Capabilities
- `candidate-data-model`: Prisma schema models for Candidate, Education, and WorkExperience with relations and constraints.

### Modified Capabilities
None.

## Non-goals

- No API endpoints, controllers, or services in this ticket (covered by subsequent UT1 tickets).
- No frontend components or forms.
- No seed data or test fixtures.
- No validation logic beyond database-level constraints (unique email).

## Impact

- **Files**: `backend/prisma/schema.prisma`, `backend/prisma/migrations/` (auto-generated).
- **Dependencies**: None; this is the first ticket.
- **Specialist agents**: **bunker** (Prisma schema + migration), **breach** (post-implementation QA).
