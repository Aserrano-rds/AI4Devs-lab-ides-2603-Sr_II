## ADDED Requirements

### Requirement: Candidate model stores personal data
The Prisma schema SHALL define a `Candidate` model with fields: `id` (Int, autoincrement PK), `firstName` (String), `lastName` (String), `email` (String, unique), `phone` (String), `address` (String), `cvFilePath` (String, optional), `createdAt` (DateTime, auto-set), `updatedAt` (DateTime, auto-updated).

#### Scenario: Candidate model exists in Prisma schema
- **WHEN** the Prisma schema is inspected
- **THEN** a `Candidate` model with all specified fields and types SHALL exist

#### Scenario: Email uniqueness enforced
- **WHEN** two candidates with the same email are inserted
- **THEN** the database SHALL reject the second insert with a unique constraint violation

### Requirement: Education model with candidate relation
The Prisma schema SHALL define an `Education` model with fields: `id` (Int, autoincrement PK), `candidateId` (Int, FK to Candidate), `institution` (String), `degree` (String), `fieldOfStudy` (String), `startDate` (DateTime), `endDate` (DateTime, optional).

#### Scenario: Education model exists in Prisma schema
- **WHEN** the Prisma schema is inspected
- **THEN** an `Education` model with all specified fields and a relation to Candidate SHALL exist

#### Scenario: Multiple education records per candidate
- **WHEN** multiple Education records are created for a single Candidate
- **THEN** all records SHALL be retrievable via the candidate's education relation

### Requirement: WorkExperience model with candidate relation
The Prisma schema SHALL define a `WorkExperience` model with fields: `id` (Int, autoincrement PK), `candidateId` (Int, FK to Candidate), `company` (String), `position` (String), `description` (String, optional), `startDate` (DateTime), `endDate` (DateTime, optional).

#### Scenario: WorkExperience model exists in Prisma schema
- **WHEN** the Prisma schema is inspected
- **THEN** a `WorkExperience` model with all specified fields and a relation to Candidate SHALL exist

#### Scenario: Multiple work experience records per candidate
- **WHEN** multiple WorkExperience records are created for a single Candidate
- **THEN** all records SHALL be retrievable via the candidate's workExperience relation

### Requirement: Cascade delete from Candidate to children
When a Candidate is deleted, all associated Education and WorkExperience records SHALL be automatically deleted via cascade.

#### Scenario: Deleting a candidate removes education records
- **WHEN** a Candidate with Education records is deleted
- **THEN** all associated Education records SHALL be removed from the database

#### Scenario: Deleting a candidate removes work experience records
- **WHEN** a Candidate with WorkExperience records is deleted
- **THEN** all associated WorkExperience records SHALL be removed from the database

### Requirement: Migration runs successfully
A Prisma migration SHALL be generated and applied without errors against the local PostgreSQL database.

#### Scenario: Migration applies cleanly
- **WHEN** `npx prisma migrate dev --name add-candidate-models` is executed
- **THEN** the migration SHALL complete without errors and the database schema SHALL reflect all three models

### Requirement: Prisma Client regeneration
The Prisma Client SHALL be regenerated after the migration to include type-safe accessors for the new models.

#### Scenario: Prisma Client generates without errors
- **WHEN** `npm run prisma:generate` is executed
- **THEN** the command SHALL complete without errors and the generated client SHALL include `Candidate`, `Education`, and `WorkExperience` types
