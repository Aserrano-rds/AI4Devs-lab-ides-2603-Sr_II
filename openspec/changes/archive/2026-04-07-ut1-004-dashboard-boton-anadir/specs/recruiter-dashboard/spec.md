## ADDED Requirements

### Requirement: Dashboard displays add candidate button
The system SHALL render a Dashboard page at the root route (`/`) with a button labeled "Añadir Candidato" that is visible without scrolling (above the fold).

#### Scenario: Dashboard renders with add candidate button
- **WHEN** the recruiter navigates to the root URL (`/`)
- **THEN** the page SHALL display a heading indicating it is the recruiter dashboard
- **THEN** the page SHALL display a button with the text "Añadir Candidato"
- **THEN** the button SHALL be visible without scrolling

#### Scenario: Dashboard button is accessible
- **WHEN** the Dashboard page renders
- **THEN** the "Añadir Candidato" element SHALL be a `button` role element

### Requirement: Add candidate button navigates to candidate form
The system SHALL navigate to the `/candidates/add` route when the recruiter clicks the "Añadir Candidato" button on the Dashboard.

#### Scenario: Click navigates to add candidate page
- **WHEN** the recruiter clicks the "Añadir Candidato" button
- **THEN** the URL SHALL change to `/candidates/add`
- **THEN** the system SHALL render the AddCandidate page content

### Requirement: Add candidate placeholder page exists
The system SHALL render a placeholder page at `/candidates/add` that indicates the user is on the add candidate page.

#### Scenario: Placeholder page renders
- **WHEN** the recruiter navigates to `/candidates/add`
- **THEN** the page SHALL display a heading or text indicating this is the add candidate page

### Requirement: Client-side routing is configured
The application SHALL use React Router to handle client-side navigation between the Dashboard and AddCandidate routes.

#### Scenario: Routes are defined
- **WHEN** the application loads
- **THEN** the route `/` SHALL render the Dashboard page
- **THEN** the route `/candidates/add` SHALL render the AddCandidate page
