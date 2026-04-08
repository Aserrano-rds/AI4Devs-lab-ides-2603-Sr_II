# UT1-006: Sección de Educación (Dinámica)

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Alta
**Estimación:** M (mediano)

---

## Descripción

Implementar la sección de educación del formulario de candidato. El reclutador puede añadir múltiples registros de educación y eliminarlos dinámicamente.

## Criterios de aceptación referenciados

- **Formulario de ingreso de datos:** El formulario debe capturar información de educación.

## Tareas

1. Crear componente `frontend/src/components/candidates/EducationSection.tsx`.
2. Cada registro de educación contiene:
   - **Institución** (`institution`): input text, obligatorio.
   - **Título** (`degree`): input text, obligatorio.
   - **Campo de estudio** (`fieldOfStudy`): input text, opcional.
   - **Fecha de inicio** (`startDate`): input date, obligatorio.
   - **Fecha de fin** (`endDate`): input date, opcional.
3. Implementar botón "Añadir Educación" que agrega un nuevo bloque vacío.
4. Cada bloque tiene un botón "Eliminar" para removerlo.
5. Integrar en `CandidateForm.tsx` debajo de la sección de datos personales.
6. Escribir tests:
   - Se renderiza el botón "Añadir Educación".
   - Al hacer clic se agrega un bloque con los campos.
   - Al hacer clic en "Eliminar" se remueve el bloque.
   - Validación: si hay un bloque, institución y título son obligatorios.

## Archivos afectados

- `frontend/src/components/candidates/EducationSection.tsx` (nuevo)
- `frontend/src/components/candidates/CandidateForm.tsx` (integrar sección)
- `frontend/src/tests/EducationSection.test.tsx` (nuevo)

## Definición de hecho (DoD)

- [ ] Se pueden añadir y eliminar registros de educación dinámicamente.
- [ ] Validación de campos obligatorios dentro de cada registro.
- [ ] Tests pasan.

## Dependencias

- **UT1-005** (el CandidateForm debe existir).
