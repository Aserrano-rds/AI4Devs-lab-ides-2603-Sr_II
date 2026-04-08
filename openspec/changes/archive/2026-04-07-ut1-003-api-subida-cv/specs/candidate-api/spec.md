## ADDED Requirements

### Requirement: POST /api/candidates/:id/cv route is registered
The candidate router SHALL include a POST route at `/:id/cv` that uses the multer upload middleware and delegates to the CV upload controller method.

#### Scenario: CV upload route exists
- **WHEN** a POST request is sent to `/api/candidates/1/cv`
- **THEN** the request SHALL be routed through the upload middleware to the upload controller handler
