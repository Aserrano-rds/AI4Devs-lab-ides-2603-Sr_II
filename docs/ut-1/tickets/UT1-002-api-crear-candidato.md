# UT1-002: API POST /api/candidates — Crear Candidato

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Backend
**Prioridad:** Alta
**Estimación:** M (mediano)

---

## Descripción

Implementar el endpoint `POST /api/candidates` que recibe los datos del candidato (datos personales, educación y experiencia laboral) y los persiste en la base de datos. Incluir validación de datos en el servidor.

## Criterios de aceptación referenciados

- **Formulario de ingreso de datos:** El endpoint debe aceptar todos los campos del candidato.
- **Validación de datos:** El servidor debe validar que los datos son completos y correctos (email válido, campos obligatorios no vacíos).
- **Confirmación de añadido:** Responder con el candidato creado y status 201.
- **Errores y manejo de excepciones:** Responder con mensajes de error adecuados (400 para validación, 409 para email duplicado, 500 para errores internos).

## Tareas

1. Crear la estructura de carpetas del backend:
   - `backend/src/routes/candidateRoutes.ts`
   - `backend/src/controllers/candidateController.ts`
   - `backend/src/services/candidateService.ts`
   - `backend/src/validators/candidateValidator.ts`
2. Implementar el validador con las reglas:
   - `firstName`, `lastName`: obligatorios, strings no vacíos.
   - `email`: obligatorio, formato de email válido.
   - `phone`: opcional, si se provee debe tener formato válido.
   - `address`: opcional.
   - `education[]`: array opcional. Si hay elementos: `institution`, `degree`, `startDate` son obligatorios.
   - `workExperience[]`: array opcional. Si hay elementos: `company`, `position`, `startDate` son obligatorios.
3. Implementar el servicio que usa Prisma Client para crear el candidato con sus relaciones (usar `create` con `include` de educación y experiencia).
4. Implementar el controlador que orquesta validación → servicio → respuesta.
5. Registrar la ruta en `backend/src/index.ts`.
6. Escribir tests de integración con Supertest:
   - Happy path: crear candidato con todos los campos → 201.
   - Validación: email inválido → 400.
   - Validación: campos obligatorios vacíos → 400.
   - Duplicado: email ya existente → 409.

## Archivos afectados

- `backend/src/routes/candidateRoutes.ts` (nuevo)
- `backend/src/controllers/candidateController.ts` (nuevo)
- `backend/src/services/candidateService.ts` (nuevo)
- `backend/src/validators/candidateValidator.ts` (nuevo)
- `backend/src/index.ts` (registrar ruta)
- `backend/src/tests/candidate.test.ts` (nuevo)

## Contrato de API

**Request:**
```
POST /api/candidates
Content-Type: application/json

{
  "firstName": "María",
  "lastName": "García",
  "email": "maria.garcia@example.com",
  "phone": "+34 612 345 678",
  "address": "Calle Mayor 10, Madrid",
  "education": [
    {
      "institution": "Universidad Complutense",
      "degree": "Grado",
      "fieldOfStudy": "Ingeniería Informática",
      "startDate": "2015-09-01",
      "endDate": "2019-06-30"
    }
  ],
  "workExperience": [
    {
      "company": "Tech Corp",
      "position": "Desarrolladora Frontend",
      "description": "Desarrollo de aplicaciones React",
      "startDate": "2019-07-01",
      "endDate": null
    }
  ]
}
```

**Response (201):**
```json
{
  "id": 1,
  "firstName": "María",
  "lastName": "García",
  "email": "maria.garcia@example.com",
  "phone": "+34 612 345 678",
  "address": "Calle Mayor 10, Madrid",
  "cvFilePath": null,
  "createdAt": "2026-04-07T10:00:00.000Z",
  "updatedAt": "2026-04-07T10:00:00.000Z",
  "education": [...],
  "workExperience": [...]
}
```

**Response (400):**
```json
{
  "error": "Validation failed",
  "details": [
    { "field": "email", "message": "El formato del correo electrónico no es válido" }
  ]
}
```

## Definición de hecho (DoD)

- [ ] El endpoint `POST /api/candidates` responde correctamente.
- [ ] Las validaciones rechazan datos inválidos con mensajes descriptivos.
- [ ] Email duplicado devuelve 409.
- [ ] Todos los tests de integración pasan (`npm test`).

## Dependencias

- **UT1-001** (modelos de Prisma deben existir).
