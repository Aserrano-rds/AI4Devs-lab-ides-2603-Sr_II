# UT1-010: Integración Formulario ↔ API y Notificaciones

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Alta
**Estimación:** M (mediano)

---

## Descripción

Conectar el formulario completo del candidato con el servicio de API. Al enviar el formulario: (1) crear el candidato, (2) si hay CV, subirlo, (3) mostrar mensaje de confirmación o error.

## Criterios de aceptación referenciados

- **Confirmación de añadido:** Debe aparecer un mensaje de confirmación indicando que el candidato ha sido añadido exitosamente.
- **Errores y manejo de excepciones:** En caso de error, el sistema debe mostrar un mensaje adecuado al usuario.

## Tareas

1. En `CandidateForm.tsx`, implementar el flujo de envío:
   - Validar todo el formulario antes de enviar.
   - Llamar a `candidateService.createCandidate(data)`.
   - Si hay archivo CV, llamar a `candidateService.uploadCv(id, file)`.
   - Mostrar estado de carga (spinner/botón deshabilitado) durante el envío.
2. Crear componente de notificaciones `frontend/src/components/common/Notification.tsx`:
   - Tipos: `success`, `error`.
   - Mensaje de éxito: "Candidato añadido exitosamente al sistema".
   - Mensaje de error: mostrar el error del servidor o un mensaje genérico.
   - Auto-cierre después de 5 segundos o cierre manual.
3. Tras éxito, redirigir al Dashboard después de mostrar la confirmación.
4. Manejar errores específicos:
   - Error de validación (400): mostrar los campos con error.
   - Email duplicado (409): mostrar mensaje específico.
   - Error de servidor (500): mostrar mensaje genérico de reintento.
   - Error de red: mostrar mensaje de conexión.
5. Escribir tests:
   - Envío exitoso muestra mensaje de confirmación.
   - Error de validación del servidor muestra errores en campos.
   - Error de red muestra mensaje de conexión.

## Archivos afectados

- `frontend/src/components/candidates/CandidateForm.tsx` (añadir lógica de envío)
- `frontend/src/components/common/Notification.tsx` (nuevo)
- `frontend/src/tests/CandidateFormIntegration.test.tsx` (nuevo)

## Definición de hecho (DoD)

- [ ] El formulario envía datos al backend correctamente.
- [ ] Se muestra mensaje de éxito tras crear candidato.
- [ ] Errores del servidor se muestran al usuario con mensajes descriptivos.
- [ ] El botón se deshabilita durante el envío (evita doble submit).
- [ ] Tests pasan.

## Dependencias

- **UT1-005**, **UT1-006**, **UT1-007**, **UT1-008** (formulario completo).
- **UT1-009** (servicio de API).
