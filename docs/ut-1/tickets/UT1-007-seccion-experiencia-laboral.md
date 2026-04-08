# UT1-007: Sección de Experiencia Laboral (Dinámica)

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Alta
**Estimación:** M (mediano)

---

## Descripción

Implementar la sección de experiencia laboral del formulario de candidato. Similar a la sección de educación, permite añadir y eliminar múltiples registros dinámicamente.

## Criterios de aceptación referenciados

- **Formulario de ingreso de datos:** El formulario debe capturar información de experiencia laboral.

## Tareas

1. Crear componente `frontend/src/components/candidates/WorkExperienceSection.tsx`.
2. Cada registro de experiencia contiene:
   - **Empresa** (`company`): input text, obligatorio.
   - **Cargo** (`position`): input text, obligatorio.
   - **Descripción** (`description`): textarea, opcional.
   - **Fecha de inicio** (`startDate`): input date, obligatorio.
   - **Fecha de fin** (`endDate`): input date, opcional (null = trabajo actual).
3. Implementar botón "Añadir Experiencia" que agrega un nuevo bloque vacío.
4. Cada bloque tiene un botón "Eliminar" para removerlo.
5. Integrar en `CandidateForm.tsx` debajo de la sección de educación.
6. Escribir tests:
   - Se renderiza el botón "Añadir Experiencia".
   - Al hacer clic se agrega un bloque con los campos.
   - Al hacer clic en "Eliminar" se remueve el bloque.
   - Validación: si hay un bloque, empresa y cargo son obligatorios.

## Archivos afectados

- `frontend/src/components/candidates/WorkExperienceSection.tsx` (nuevo)
- `frontend/src/components/candidates/CandidateForm.tsx` (integrar sección)
- `frontend/src/tests/WorkExperienceSection.test.tsx` (nuevo)

## Definición de hecho (DoD)

- [ ] Se pueden añadir y eliminar registros de experiencia dinámicamente.
- [ ] Validación de campos obligatorios dentro de cada registro.
- [ ] Tests pasan.

## Dependencias

- **UT1-005** (el CandidateForm debe existir).
- Puede desarrollarse en paralelo con **UT1-006**.
