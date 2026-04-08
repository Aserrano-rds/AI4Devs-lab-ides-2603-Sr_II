# UT1-009: Servicio de API en Frontend

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Alta
**Estimación:** S (pequeño)

---

## Descripción

Crear el servicio (capa de API) en el frontend para comunicarse con el backend. Encapsula las llamadas HTTP para crear candidato y subir CV.

## Criterios de aceptación referenciados

- **Errores y manejo de excepciones:** El servicio debe propagar errores del servidor de manera que la UI pueda mostrar mensajes adecuados.

## Tareas

1. Crear `frontend/src/services/candidateService.ts`.
2. Implementar funciones:
   - `createCandidate(data: CandidateFormData): Promise<Candidate>` — POST a `/api/candidates`.
   - `uploadCv(candidateId: number, file: File): Promise<Candidate>` — POST multipart a `/api/candidates/:id/cv`.
3. Crear tipos en `frontend/src/types/candidate.ts`:
   - `CandidateFormData` (input del formulario).
   - `Candidate` (respuesta del servidor).
   - `Education`, `WorkExperience`.
   - `ApiError` (estructura de error del servidor).
4. Configurar la base URL del API (usar variable de entorno `REACT_APP_API_URL` o default `http://localhost:3010`).
5. Manejar errores HTTP: parsear respuestas de error del servidor y lanzar excepciones tipadas.
6. Escribir tests unitarios (mockear fetch/axios).

## Archivos afectados

- `frontend/src/services/candidateService.ts` (nuevo)
- `frontend/src/types/candidate.ts` (nuevo)
- `frontend/src/tests/candidateService.test.ts` (nuevo)

## Definición de hecho (DoD)

- [ ] El servicio expone `createCandidate` y `uploadCv`.
- [ ] Los tipos están definidos y son consistentes con el contrato de API del backend (UT1-002, UT1-003).
- [ ] Errores del servidor se propagan con estructura tipada.
- [ ] Tests unitarios pasan.

## Dependencias

- Ninguna directa (los tipos se basan en el contrato definido en UT1-002/UT1-003, pero el código no depende de que estén implementados).
