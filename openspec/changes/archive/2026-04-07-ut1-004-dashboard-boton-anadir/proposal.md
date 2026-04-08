## Why

The frontend currently shows the default CRA boilerplate with no navigation or application structure. Recruiters need a Dashboard as the entry point to the system, with a clearly visible button to add new candidates — this is the first user-facing feature for UT-1 (Añadir Candidato al Sistema).

## What Changes

- Install `react-router-dom` and configure client-side routing in `App.tsx`.
- Create a `Dashboard` page with a prominent "Añadir Candidato" button.
- Create a placeholder `AddCandidate` page at `/candidates/add`.
- Add tests verifying the button renders and navigation works.

## Capabilities

### New Capabilities
- `recruiter-dashboard`: Recruiter landing page with navigation to candidate management features.

### Modified Capabilities
<!-- None — this is the first frontend capability -->

## Impact

- **Frontend only** — no backend or database changes.
- **New dependency**: `react-router-dom` (+ `@types/react-router-dom`).
- **Files affected**: `App.tsx` (replace boilerplate with Router), new `pages/Dashboard.tsx`, new `pages/AddCandidate.tsx`, new test file.
- **Specialist agents**: `veil` (React components, routing, tests).
