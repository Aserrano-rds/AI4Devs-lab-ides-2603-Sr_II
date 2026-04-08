## Context

The Candidate model already includes a `cvFilePath` optional string field. The existing candidate API (`POST /api/candidates`) handles JSON payloads through the routes → controllers → services → Prisma layer pattern. There is no file upload capability in the backend yet. Multer is the standard Express middleware for handling `multipart/form-data` file uploads.

The upload endpoint is a prerequisite for recruiters to attach CVs to candidate profiles, completing the candidate creation workflow defined in UT-1.

## Goals / Non-Goals

**Goals:**
- Accept PDF and DOCX file uploads via a dedicated endpoint per candidate
- Store files on the local filesystem under `backend/uploads/cvs/`
- Validate file type and size before storage
- Update the candidate's `cvFilePath` in the database
- Follow existing backend layer conventions (routes → controllers → services)

**Non-Goals:**
- Cloud storage (S3, GCS) — local disk is sufficient for this phase
- File content scanning or virus checking
- CV parsing or text extraction
- Serving/downloading the uploaded CV (separate ticket)
- Frontend integration (separate ticket)

## Decisions

### 1. Use multer for file handling
**Decision**: Use `multer` with `diskStorage` engine.
**Rationale**: Multer is the de facto standard for Express file uploads. It handles multipart parsing, file size limits, and storage configuration. Using `diskStorage` allows control over file naming.
**Alternative considered**: `busboy` directly — lower-level, more boilerplate for equivalent functionality.

### 2. File naming convention: `{candidateId}_{timestamp}_{originalName}`
**Decision**: Name stored files as `{candidateId}_{timestamp}_{originalName}` to ensure uniqueness and traceability.
**Rationale**: Prevents collisions when re-uploading CVs. The candidate ID prefix makes it easy to associate files with candidates on disk.
**Alternative considered**: UUID-based naming — less traceable when inspecting files manually.

### 3. Validate file type via MIME type and extension
**Decision**: Check both the file extension (`.pdf`, `.docx`) and the MIME type (`application/pdf`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`).
**Rationale**: Extension-only checks can be bypassed by renaming files. Dual validation is more robust.

### 4. Upload middleware as a separate module
**Decision**: Create `backend/src/middleware/uploadMiddleware.ts` containing the multer configuration.
**Rationale**: Keeps the upload logic reusable and separate from route/controller concerns, consistent with Express middleware patterns.

### 5. Validate candidate existence before file write
**Decision**: The controller first checks that the candidate exists (returning 404 if not), then proceeds with the upload.
**Rationale**: Avoids orphaned files on disk for non-existent candidates. Multer runs as middleware before the controller, so we use a two-step approach: multer processes the file, then the controller validates and either keeps or removes it.

**Revised approach**: Use multer in the route, then in the controller check candidate existence. If the candidate doesn't exist, delete the uploaded file and return 404. This is simpler than pre-validation middleware.

## Risks / Trade-offs

- **[Disk space]** → No automatic cleanup of old CVs when re-uploading. Acceptable for MVP; can add cleanup in a future ticket.
- **[Orphaned files on error]** → If the DB update fails after file write, the file remains on disk. Mitigation: wrap in try/catch and delete file on DB error.
- **[No cloud storage]** → Files are lost if server disk fails. Acceptable for local development phase.
- **[File size in memory]** → Multer diskStorage writes directly to disk, so large files don't consume memory. No risk here.
