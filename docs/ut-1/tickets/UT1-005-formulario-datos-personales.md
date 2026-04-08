# UT1-005: Formulario de Datos Personales del Candidato

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Alta
**Estimación:** M (mediano)

---

## Descripción

Implementar la sección de datos personales del formulario de creación de candidato. Esta es la primera sección del formulario en la página `/candidates/add`.

## Criterios de aceptación referenciados

- **Formulario de ingreso de datos:** Nombre, apellido, correo electrónico, teléfono, dirección.
- **Validación de datos:** Email con formato válido, campos obligatorios no vacíos.

## Tareas

1. Crear componentes:
   - `frontend/src/components/candidates/CandidateForm.tsx` — contenedor principal del formulario.
   - `frontend/src/components/candidates/PersonalInfoSection.tsx` — sección de datos personales.
2. Implementar `PersonalInfoSection` con los campos:
   - **Nombre** (`firstName`): input text, obligatorio.
   - **Apellido** (`lastName`): input text, obligatorio.
   - **Correo electrónico** (`email`): input email, obligatorio, validación de formato.
   - **Teléfono** (`phone`): input tel, opcional.
   - **Dirección** (`address`): textarea, opcional.
3. Cada campo debe mostrar su label asociado (accesibilidad) y mensaje de error inline cuando la validación falla.
4. Gestionar el estado del formulario con `useState` o un hook personalizado `useForm`.
5. Integrar en `AddCandidate.tsx` (reemplazar placeholder del UT1-004).
6. Escribir tests:
   - Se renderizan todos los campos con sus labels.
   - Validación: enviar con nombre vacío muestra error.
   - Validación: email inválido muestra error.
   - Campos opcionales no generan error si están vacíos.

## Archivos afectados

- `frontend/src/components/candidates/CandidateForm.tsx` (nuevo)
- `frontend/src/components/candidates/PersonalInfoSection.tsx` (nuevo)
- `frontend/src/pages/AddCandidate.tsx` (integrar formulario)
- `frontend/src/tests/PersonalInfoSection.test.tsx` (nuevo)

## Definición de hecho (DoD)

- [ ] Los 5 campos se renderizan con labels accesibles.
- [ ] Validación inline funciona para campos obligatorios y formato de email.
- [ ] Tests pasan.

## Dependencias

- **UT1-004** (la página AddCandidate debe existir como placeholder).
