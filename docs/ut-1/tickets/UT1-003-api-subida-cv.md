# UT1-003: API POST /api/candidates/:id/cv — Subida de CV

**User Story:** UT-1 — Añadir Candidato al Sistema
**Tipo:** Backend
**Prioridad:** Media
**Estimación:** M (mediano)

---

## Descripción

Implementar el endpoint para subir el CV de un candidato en formato PDF o DOCX. El archivo se almacena en disco (carpeta `uploads/`) y se guarda la ruta en el campo `cvFilePath` del candidato.

## Criterios de aceptación referenciados

- **Carga de documentos:** El reclutador debe poder cargar el CV en formato PDF o DOCX.
- **Errores y manejo de excepciones:** Rechazar archivos con formato no permitido o que excedan el tamaño máximo.

## Tareas

1. Instalar `multer` y `@types/multer` en el backend.
2. Crear middleware de upload en `backend/src/middleware/uploadMiddleware.ts`:
   - Destino: `backend/uploads/cvs/`.
   - Formatos permitidos: `.pdf`, `.docx`.
   - Tamaño máximo: 5 MB.
   - Nombre de archivo: `{candidateId}_{timestamp}_{originalName}`.
3. Implementar endpoint `POST /api/candidates/:id/cv`:
   - Validar que el candidato existe (404 si no).
   - Subir archivo con multer.
   - Actualizar `cvFilePath` en la BD.
   - Responder con el candidato actualizado (200).
4. Añadir `uploads/` al `.gitignore`.
5. Escribir tests:
   - Happy path: subir PDF → 200 + `cvFilePath` actualizado.
   - Formato inválido: subir .txt → 400.
   - Candidato no existe → 404.

## Archivos afectados

- `backend/src/middleware/uploadMiddleware.ts` (nuevo)
- `backend/src/routes/candidateRoutes.ts` (añadir ruta)
- `backend/src/controllers/candidateController.ts` (añadir método)
- `backend/src/services/candidateService.ts` (añadir método)
- `backend/.gitignore` (añadir uploads/)
- `backend/src/tests/candidateUpload.test.ts` (nuevo)

## Contrato de API

**Request:**
```
POST /api/candidates/1/cv
Content-Type: multipart/form-data

file: <archivo.pdf>
```

**Response (200):**
```json
{
  "id": 1,
  "firstName": "María",
  "lastName": "García",
  "cvFilePath": "uploads/cvs/1_1712505600000_cv_maria.pdf",
  ...
}
```

**Response (400):**
```json
{
  "error": "Formato de archivo no permitido. Solo se aceptan PDF y DOCX."
}
```

## Definición de hecho (DoD)

- [ ] El endpoint acepta y almacena archivos PDF y DOCX.
- [ ] Rechaza otros formatos con mensaje descriptivo.
- [ ] El `cvFilePath` se actualiza en la BD.
- [ ] La carpeta `uploads/` está en `.gitignore`.
- [ ] Todos los tests pasan.

## Dependencias

- **UT1-001** (modelo Candidate).
- **UT1-002** (debe existir al menos un candidato para probar).
