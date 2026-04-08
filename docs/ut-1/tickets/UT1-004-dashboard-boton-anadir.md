# UT1-004: Dashboard del Reclutador con Botón "Añadir Candidato"

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Alta
**Estimación:** S (pequeño)

---

## Descripción

Crear la página principal (Dashboard) del reclutador con un botón claramente visible para añadir un nuevo candidato. Al hacer clic, el usuario navega al formulario de creación de candidato.

## Criterios de aceptación referenciados

- **Accesibilidad de la función:** Debe haber un botón o enlace claramente visible para añadir un nuevo candidato desde la página principal del dashboard del reclutador.

## Tareas

1. Instalar `react-router-dom` y `@types/react-router-dom`.
2. Crear estructura de carpetas:
   - `frontend/src/pages/Dashboard.tsx`
   - `frontend/src/pages/AddCandidate.tsx` (placeholder vacío por ahora)
3. Configurar React Router en `App.tsx`:
   - `/` → Dashboard
   - `/candidates/add` → AddCandidate (placeholder)
4. Implementar `Dashboard.tsx`:
   - Título: "Panel del Reclutador" o similar.
   - Botón prominente: "Añadir Candidato" que navega a `/candidates/add`.
   - El botón debe ser visible sin scroll (above the fold).
5. Escribir tests:
   - El dashboard muestra el botón "Añadir Candidato".
   - Al hacer clic en el botón, se navega a `/candidates/add`.

## Archivos afectados

- `frontend/src/App.tsx` (configurar Router)
- `frontend/src/pages/Dashboard.tsx` (nuevo)
- `frontend/src/pages/AddCandidate.tsx` (nuevo, placeholder)
- `frontend/src/tests/Dashboard.test.tsx` (nuevo)

## Definición de hecho (DoD)

- [ ] El Dashboard se renderiza con un botón "Añadir Candidato" visible.
- [ ] El clic en el botón navega a `/candidates/add`.
- [ ] Tests pasan (`npm test`).

## Dependencias

- Ninguna (puede desarrollarse en paralelo con los tickets de backend).
