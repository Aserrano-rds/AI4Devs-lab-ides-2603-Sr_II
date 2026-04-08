# UT1-011: Estilos, Responsive y Accesibilidad

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Frontend
**Prioridad:** Media
**Estimación:** M (mediano)

---

## Descripción

Aplicar estilos CSS al formulario y dashboard, asegurar que la interfaz sea responsive (móvil, tablet, desktop) y cumple con estándares de accesibilidad (WCAG 2.1 nivel AA).

## Criterios de aceptación referenciados

- **Accesibilidad y compatibilidad:** La funcionalidad debe ser accesible y compatible con diferentes dispositivos y navegadores web.
- **Accesibilidad de la función:** El botón debe ser claramente visible.

## Tareas

1. Aplicar estilos CSS/módulos CSS al formulario:
   - Layout claro con secciones visualmente diferenciadas.
   - Campos de formulario con tamaño adecuado y espaciado.
   - Botón de submit prominente con estado hover/focus/disabled.
   - Mensajes de error en rojo con icono.
   - Mensajes de éxito en verde.
2. Responsive design:
   - Mobile (< 768px): formulario en una columna, campos al 100% de ancho.
   - Tablet (768px - 1024px): formulario con algo más de margen.
   - Desktop (> 1024px): formulario centrado con ancho máximo (~800px).
3. Accesibilidad:
   - Todos los inputs tienen `label` asociado (ya implementado en UT1-005/006/007).
   - Roles ARIA donde sea necesario (`aria-invalid`, `aria-describedby` para errores).
   - Orden de tabulación lógico.
   - Contraste de colores suficiente (ratio 4.5:1 mínimo).
   - El formulario es navegable completamente con teclado.
4. Escribir tests:
   - Verificar que los campos tienen labels accesibles.
   - Verificar roles ARIA en campos con error.

## Archivos afectados

- `frontend/src/components/candidates/*.tsx` (añadir clases CSS)
- `frontend/src/styles/` o CSS modules junto a componentes (nuevos)
- `frontend/src/pages/Dashboard.tsx` (estilos)
- `frontend/src/tests/Accessibility.test.tsx` (nuevo)

## Definición de hecho (DoD)

- [ ] El formulario se ve correctamente en móvil, tablet y desktop.
- [ ] Los campos tienen labels y ARIA attributes correctos.
- [ ] El formulario es completamente navegable con teclado.
- [ ] Contraste de colores cumple WCAG 2.1 AA.
- [ ] Tests pasan.

## Dependencias

- **UT1-010** (integración completa del formulario).
