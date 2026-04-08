# UT1-008: Componente de Carga de CV

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Media
**Estimación:** S (pequeño)

---

## Descripción

Implementar el componente de frontend para cargar el CV del candidato. Permite seleccionar un archivo PDF o DOCX y muestra el nombre del archivo seleccionado. La subida real al servidor se realiza después de crear el candidato (en el ticket de integración UT1-010).

## Criterios de aceptación referenciados

- **Carga de documentos:** El reclutador debe tener la opción de cargar el CV del candidato en formato PDF o DOCX.

## Tareas

1. Crear componente `frontend/src/components/candidates/CvUploadSection.tsx`.
2. Implementar:
   - Input de tipo file con `accept=".pdf,.docx"`.
   - Zona visual de drag & drop (opcional, mejora UX) o botón "Seleccionar archivo".
   - Mostrar nombre del archivo seleccionado.
   - Botón para quitar el archivo seleccionado.
   - Mensaje de error si el formato no es válido.
   - Indicación de tamaño máximo: 5 MB.
3. Integrar en `CandidateForm.tsx` debajo de la sección de experiencia laboral.
4. Escribir tests:
   - Se renderiza el input de archivo.
   - Solo acepta archivos PDF y DOCX.
   - Muestra el nombre del archivo seleccionado.

## Archivos afectados

- `frontend/src/components/candidates/CvUploadSection.tsx` (nuevo)
- `frontend/src/components/candidates/CandidateForm.tsx` (integrar sección)
- `frontend/src/tests/CvUploadSection.test.tsx` (nuevo)

## Definición de hecho (DoD)

- [ ] El componente permite seleccionar archivos PDF/DOCX.
- [ ] Muestra el nombre del archivo seleccionado.
- [ ] Rechaza visualmente formatos no permitidos.
- [ ] Tests pasan.

## Dependencias

- **UT1-005** (el CandidateForm debe existir).
