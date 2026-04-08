## ADDED Requirements

### Requirement: POST /api/candidates/:id/cv uploads a CV file
The endpoint SHALL accept a multipart/form-data request with a single file field named `file`. It SHALL store the file on disk under `backend/uploads/cvs/` with the naming pattern `{candidateId}_{timestamp}_{originalName}`. It SHALL update the candidate's `cvFilePath` in the database and return the full candidate object with status 200.

#### Scenario: Upload PDF file successfully
- **WHEN** a POST request is sent to `/api/candidates/1/cv` with a valid PDF file
- **THEN** the server SHALL respond with status 200 and a JSON body containing the candidate with `cvFilePath` set to the relative path of the stored file (e.g., `uploads/cvs/1_1712505600000_cv.pdf`)

#### Scenario: Upload DOCX file successfully
- **WHEN** a POST request is sent to `/api/candidates/1/cv` with a valid DOCX file
- **THEN** the server SHALL respond with status 200 and a JSON body containing the candidate with `cvFilePath` set to the relative path of the stored file

#### Scenario: Re-uploading a CV updates the path
- **WHEN** a candidate already has a `cvFilePath` and a new CV file is uploaded
- **THEN** the server SHALL store the new file and update `cvFilePath` to the new file's path, responding with status 200

### Requirement: Upload rejects invalid file formats
The endpoint SHALL reject files that are not PDF or DOCX. Validation SHALL check both file extension and MIME type. Allowed MIME types: `application/pdf`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`. Allowed extensions: `.pdf`, `.docx`.

#### Scenario: Upload TXT file returns 400
- **WHEN** a POST request is sent with a `.txt` file
- **THEN** the server SHALL respond with status 400 and body `{ "error": "Formato de archivo no permitido. Solo se aceptan PDF y DOCX." }`

#### Scenario: Upload JPG file returns 400
- **WHEN** a POST request is sent with a `.jpg` image file
- **THEN** the server SHALL respond with status 400 and body `{ "error": "Formato de archivo no permitido. Solo se aceptan PDF y DOCX." }`

### Requirement: Upload rejects files exceeding 5 MB
The endpoint SHALL reject files larger than 5 MB.

#### Scenario: Upload file larger than 5 MB returns 400
- **WHEN** a POST request is sent with a file exceeding 5 MB
- **THEN** the server SHALL respond with status 400 and an error message indicating the file is too large

### Requirement: Upload requires an existing candidate
The endpoint SHALL verify that the candidate with the given ID exists before accepting the upload. If the candidate does not exist, the uploaded file SHALL be removed from disk.

#### Scenario: Upload to non-existent candidate returns 404
- **WHEN** a POST request is sent to `/api/candidates/99999/cv` with a valid PDF file
- **THEN** the server SHALL respond with status 404 and body `{ "error": "Candidate not found" }`

### Requirement: Upload requires a file in the request
The endpoint SHALL return an error if no file is provided in the request.

#### Scenario: Request without file returns 400
- **WHEN** a POST request is sent to `/api/candidates/1/cv` without a file field
- **THEN** the server SHALL respond with status 400 and body `{ "error": "No file uploaded" }`

### Requirement: Upload directory is excluded from version control
The `uploads/` directory SHALL be listed in `.gitignore` to prevent committing uploaded files to the repository.

#### Scenario: .gitignore contains uploads entry
- **WHEN** the `.gitignore` file is inspected
- **THEN** it SHALL contain an entry for `uploads/`
