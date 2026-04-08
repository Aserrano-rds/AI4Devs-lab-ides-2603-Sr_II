## Context

The LTI system has a single `User` model in Prisma. To support the candidate tracking pipeline (User Story UT-1), we need foundational data models for candidates, their education history, and work experience. The existing schema uses autoincrement integer IDs and PostgreSQL via Docker.

## Goals / Non-Goals

**Goals:**
- Define Candidate, Education, and WorkExperience Prisma models consistent with the existing `User` model conventions.
- Enforce data integrity via unique email constraint and cascade deletes.
- Generate a clean migration that runs against the local PostgreSQL instance.

**Non-Goals:**
- No API layer, validation logic, or business rules (subsequent tickets).
- No indexing beyond the default primary key and unique constraints.
- No seed data or fixtures.

## Decisions

### 1. Integer autoincrement IDs (`@id @default(autoincrement())`)
**Rationale:** Consistent with the existing `User` model. Simpler than UUIDs for a local-first system. If UUID is needed later, a migration can handle it.
**Alternative considered:** UUID (`@default(uuid())`) — rejected for consistency with existing schema.

### 2. `DateTime` for date fields (`startDate`, `endDate`)
**Rationale:** Prisma maps `DateTime` to PostgreSQL `timestamp(3)`. This is the standard Prisma type for dates. The `endDate` fields are optional (`DateTime?`) to represent ongoing education or current employment.
**Alternative considered:** `String` with ISO format — rejected because it loses DB-level date comparison and validation.

### 3. Cascade delete on relations
**Rationale:** When a Candidate is deleted, their Education and WorkExperience records have no meaning and should be removed. This is configured via `onDelete: Cascade` on the relation's `@relation` directive.
**Alternative considered:** Soft delete — out of scope; can be added later if needed.

### 4. `email` unique constraint on Candidate
**Rationale:** Prevents duplicate candidate entries. Matches the ticket requirement and is consistent with the `User` model's `@unique` email.

## Risks / Trade-offs

- **[Integer IDs exposed in URLs]** → Low risk for now; no API in this ticket. Future tickets can add obfuscation if needed.
- **[DateTime precision]** → Prisma's `DateTime` stores timestamp with milliseconds. For education/work dates, day-level precision would suffice, but the overhead is negligible and this is Prisma's default.
- **[No soft delete]** → Cascade hard-delete means data is unrecoverable. Acceptable for MVP; soft delete can be layered in later.
