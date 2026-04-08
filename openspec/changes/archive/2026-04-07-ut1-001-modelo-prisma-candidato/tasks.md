## 1. Prisma Schema — Models and Relations (`bunker`)

- [x] 1.1 Add `Candidate` model to `backend/prisma/schema.prisma` with fields: `id` (Int, autoincrement PK), `firstName` (String), `lastName` (String), `email` (String, unique), `phone` (String), `address` (String), `cvFilePath` (String?), `createdAt` (DateTime, default now), `updatedAt` (DateTime, auto-updated). Include `education` and `workExperience` relation fields.
- [x] 1.2 Add `Education` model with fields: `id` (Int, autoincrement PK), `candidateId` (Int), `institution` (String), `degree` (String), `fieldOfStudy` (String), `startDate` (DateTime), `endDate` (DateTime?). Configure `@relation` to Candidate with `onDelete: Cascade`.
- [x] 1.3 Add `WorkExperience` model with fields: `id` (Int, autoincrement PK), `candidateId` (Int), `company` (String), `position` (String), `description` (String?), `startDate` (DateTime), `endDate` (DateTime?). Configure `@relation` to Candidate with `onDelete: Cascade`.

## 2. Migration and Client Generation (`bunker`)

- [x] 2.1 Run `npx prisma migrate dev --name add-candidate-models` to generate and apply the migration.
- [x] 2.2 Run `npm run prisma:generate` to regenerate the Prisma Client with new model types.

## 3. Verification (`breach`)

- [x] 3.1 Verify the three models exist in `backend/prisma/schema.prisma` with correct fields, types, and relations.
- [x] 3.2 Verify the migration file was created under `backend/prisma/migrations/` and applied successfully.
- [x] 3.3 Verify `npm run prisma:generate` completes without errors.
