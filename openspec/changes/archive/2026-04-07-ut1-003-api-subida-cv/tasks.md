## 1. Setup & Dependencies

- [x] 1.1 Install `multer` and `@types/multer` in the backend — `backend-developer`
- [x] 1.2 Add `uploads/` to `backend/.gitignore` — `backend-developer`

## 2. Upload Middleware

- [x] 2.1 Create `backend/src/middleware/uploadMiddleware.ts` with multer diskStorage config: destination `backend/uploads/cvs/`, file naming `{candidateId}_{timestamp}_{originalName}`, file filter for PDF/DOCX (extension + MIME type), 5 MB size limit — `backend-developer`

## 3. Service Layer

- [x] 3.1 Add `findCandidateById(id: number)` method to `backend/src/services/candidateService.ts` to look up a candidate by ID — `backend-developer`
- [x] 3.2 Add `updateCandidateCvPath(id: number, cvFilePath: string)` method to `backend/src/services/candidateService.ts` to update the candidate's `cvFilePath` and return the full candidate with relations — `backend-developer`

## 4. Controller

- [x] 4.1 Add `uploadCv` handler to `backend/src/controllers/candidateController.ts`: validate candidate exists (404), validate file present (400), call service to update `cvFilePath`, return updated candidate (200). On DB error, delete uploaded file and return 500 — `backend-developer`

## 5. Route Registration

- [x] 5.1 Add `POST /:id/cv` route to `backend/src/routes/candidateRoutes.ts` using the upload middleware and `uploadCv` controller — `backend-developer`

## 6. Tests

- [x] 6.1 Create `backend/src/tests/candidateUpload.test.ts` with integration tests: happy path PDF upload (200), happy path DOCX upload (200), invalid format .txt (400), candidate not found (404), no file provided (400) — `backend-developer`

## 7. Verification

- [x] 7.1 Run full backend test suite and verify all tests pass — `backend-developer`
