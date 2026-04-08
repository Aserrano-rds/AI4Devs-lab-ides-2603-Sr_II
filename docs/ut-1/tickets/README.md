# UT-1: Añadir Candidato al Sistema — Plan de Tickets

## Resumen

La user story se descompuso en **11 tickets** organizados en 4 fases de desarrollo. Los tickets de backend y frontend pueden ejecutarse en paralelo dentro de cada fase.

## Mapa de dependencias

```
Fase 1 (Base):
  UT1-001 Modelo Prisma ─────────────────────┐
  UT1-004 Dashboard + Botón ──────────┐       │
                                      │       │
Fase 2 (Funcionalidad core):         │       │
  UT1-002 API Crear Candidato ◄───────┼───────┘
  UT1-003 API Subida CV ◄────────────┼───────┘
  UT1-005 Form Datos Personales ◄────┘
  UT1-009 Servicio API Frontend
                                      │
Fase 3 (Secciones dinámicas):        │
  UT1-006 Sección Educación ◄────────┤ (depende de UT1-005)
  UT1-007 Sección Experiencia ◄──────┤ (depende de UT1-005)
  UT1-008 Componente Carga CV ◄──────┘ (depende de UT1-005)
                                      │
Fase 4 (Integración y pulido):       │
  UT1-010 Integración Form↔API ◄─────┤ (depende de Fase 2+3)
  UT1-011 Estilos + Responsive ◄─────┘ (depende de UT1-010)
```

## Lista de tickets

| ID | Ticket | Tipo | Prioridad | Tamaño | Dependencias |
|----|--------|------|-----------|--------|--------------|
| UT1-001 | [Modelo Prisma — Candidato](UT1-001-modelo-prisma-candidato.md) | Backend/BD | Alta | S | — |
| UT1-002 | [API POST /api/candidates](UT1-002-api-crear-candidato.md) | Backend | Alta | M | UT1-001 |
| UT1-003 | [API Subida de CV](UT1-003-api-subida-cv.md) | Backend | Media | M | UT1-001 |
| UT1-004 | [Dashboard con Botón](UT1-004-dashboard-boton-anadir.md) | Frontend | Alta | S | — |
| UT1-005 | [Formulario Datos Personales](UT1-005-formulario-datos-personales.md) | Frontend | Alta | M | UT1-004 |
| UT1-006 | [Sección Educación](UT1-006-seccion-educacion.md) | Frontend | Alta | M | UT1-005 |
| UT1-007 | [Sección Experiencia Laboral](UT1-007-seccion-experiencia-laboral.md) | Frontend | Alta | M | UT1-005 |
| UT1-008 | [Componente Carga CV](UT1-008-componente-carga-cv.md) | Frontend | Media | S | UT1-005 |
| UT1-009 | [Servicio API Frontend](UT1-009-servicio-api-frontend.md) | Frontend | Alta | S | — |
| UT1-010 | [Integración Form ↔ API](UT1-010-integracion-formulario-api.md) | Frontend | Alta | M | UT1-005..009 |
| UT1-011 | [Estilos + Responsive + A11y](UT1-011-estilos-responsive-accesibilidad.md) | Frontend | Media | M | UT1-010 |

## Orden de ejecución recomendado

### Fase 1 — Base (paralelo)
- **UT1-001** (Backend): Modelo Prisma + migración
- **UT1-004** (Frontend): Dashboard con botón
- **UT1-009** (Frontend): Servicio API + tipos

### Fase 2 — Funcionalidad core (paralelo)
- **UT1-002** (Backend): Endpoint crear candidato
- **UT1-003** (Backend): Endpoint subida CV
- **UT1-005** (Frontend): Formulario datos personales

### Fase 3 — Secciones dinámicas (paralelo)
- **UT1-006** (Frontend): Sección educación
- **UT1-007** (Frontend): Sección experiencia laboral
- **UT1-008** (Frontend): Componente carga CV

### Fase 4 — Integración y pulido (secuencial)
- **UT1-010**: Conectar formulario con API + notificaciones
- **UT1-011**: Estilos responsive + accesibilidad

## Cobertura de criterios de aceptación

| Criterio de aceptación | Tickets que lo cubren |
|------------------------|----------------------|
| Accesibilidad de la función (botón visible) | UT1-004, UT1-011 |
| Formulario de ingreso de datos | UT1-005, UT1-006, UT1-007 |
| Validación de datos | UT1-002, UT1-005, UT1-006, UT1-007 |
| Carga de documentos (PDF/DOCX) | UT1-003, UT1-008 |
| Confirmación de añadido | UT1-010 |
| Errores y manejo de excepciones | UT1-002, UT1-009, UT1-010 |
| Accesibilidad y compatibilidad | UT1-011 |
