# UT1-001: Modelo Prisma — Candidato, Educación y Experiencia Laboral

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Backend / Base de datos
**Prioridad:** Alta (bloqueante para el resto de tickets)
**Estimación:** S (pequeño)

---

## Descripción

Crear los modelos de Prisma para representar un candidato con sus datos personales, registros de educación y experiencia laboral. Generar la migración inicial y el Prisma Client.

## Criterios de aceptación referenciados

- **Formulario de ingreso de datos:** Los modelos deben soportar los campos: nombre, apellido, correo electrónico, teléfono, dirección, educación (múltiple) y experiencia laboral (múltiple).

## Tareas

1. Añadir al schema de Prisma (`backend/prisma/schema.prisma`) los siguientes modelos:
   - **Candidate**: `id`, `firstName`, `lastName`, `email` (unique), `phone`, `address`, `cvFilePath` (opcional), `createdAt`, `updatedAt`.
   - **Education**: `id`, `candidateId` (FK → Candidate), `institution`, `degree`, `fieldOfStudy`, `startDate`, `endDate` (opcional).
   - **WorkExperience**: `id`, `candidateId` (FK → Candidate), `company`, `position`, `description` (opcional), `startDate`, `endDate` (opcional).
2. Configurar relaciones: un Candidate tiene muchas Education y muchas WorkExperience (cascade delete).
3. Ejecutar `npx prisma migrate dev --name add-candidate-models` para crear la migración.
4. Ejecutar `npm run prisma:generate` para regenerar el Prisma Client.

## Archivos afectados

- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/` (autogenerado)

## Definición de hecho (DoD)

- [ ] Los tres modelos existen en el schema de Prisma.
- [ ] La migración se ejecuta sin errores contra la BD local.
- [ ] El Prisma Client se regenera correctamente (`npm run prisma:generate` sin errores).

## Dependencias

- Ninguna (primer ticket).

## Notas técnicas

- Usar `@id @default(autoincrement())` para los IDs (consistente con el modelo `User` existente).
- Los campos de fecha (`startDate`, `endDate`) usar tipo `DateTime`.
- `email` en Candidate debe ser `@unique` para evitar duplicados.
