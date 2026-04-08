## Why

Recruiters need to attach CV documents (PDF/DOCX) to candidate profiles. The `Candidate` model already has a `cvFilePath` field but there is no endpoint to upload files. Without this, candidate profiles remain incomplete and recruiters must manage CVs outside the system.

## What Changes

- Add a new `POST /api/candidates/:id/cv` endpoint that accepts multipart file uploads
- Install `multer` middleware for handling `multipart/form-data`
- Store uploaded files on disk under `backend/uploads/cvs/`
- Validate file format (only PDF and DOCX allowed) and size (max 5 MB)
- Update the candidate's `cvFilePath` in the database after successful upload
- Add `uploads/` to `.gitignore` to prevent committing uploaded files

## Capabilities

### New Capabilities
- `cv-upload`: API endpoint and middleware for uploading CV files to candidate profiles, including file validation, disk storage, and database path persistence.

### Modified Capabilities
- `candidate-api`: Adding a new route (`POST /:id/cv`) to the existing candidate routes. The existing spec gains a new requirement for file upload handling.

## Impact

- **Backend routes/controllers/services**: New upload route, controller method, and service method added to the existing candidate module
- **Middleware**: New `uploadMiddleware.ts` using multer for file handling
- **Dependencies**: `multer` and `@types/multer` added to backend
- **Filesystem**: `backend/uploads/cvs/` directory created at runtime for file storage
- **Git**: `uploads/` excluded via `.gitignore`
- **Tests**: New test file for upload endpoint covering happy path, invalid format, and missing candidate scenarios
- **Specialist agents**: `wire` (backend implementation + tests)
