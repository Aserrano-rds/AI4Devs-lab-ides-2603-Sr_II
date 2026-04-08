## Context

The frontend is the default Create React App boilerplate with no routing or application pages. The UT-1 flow requires a recruiter Dashboard as the main entry point, with navigation to an "Add Candidate" form. This ticket (UT1-004) establishes the routing foundation and the Dashboard page.

Current state:
- `App.tsx` renders CRA default content.
- No `react-router-dom` installed.
- No `pages/` directory exists.

## Goals / Non-Goals

**Goals:**
- Set up React Router for client-side navigation.
- Create a Dashboard page with a visible "Añadir Candidato" button.
- Create a placeholder AddCandidate page at `/candidates/add`.
- Establish the `pages/` folder convention for future pages.

**Non-Goals:**
- Implementing the actual AddCandidate form (covered by UT1-005).
- Adding layout components (header, sidebar, footer) — future work.
- Authentication or route guards.
- Responsive design beyond basic visibility of the button.

## Decisions

### 1. Use `react-router-dom` v6 with `BrowserRouter`
**Rationale:** CRA already supports client-side routing. v6 is the current stable version with a simpler API (`Routes`/`Route` instead of `Switch`). `BrowserRouter` is appropriate for a standard SPA.

**Alternative considered:** HashRouter — rejected because there's no requirement for static file hosting without server-side configuration.

### 2. Pages live in `frontend/src/pages/`
**Rationale:** Follows common React project conventions. Keeps route-level components separate from reusable UI components (which would go in `components/` later).

### 3. Tests live in `frontend/src/tests/`
**Rationale:** Matches the existing project convention established in `jest.config.js` (roots set to `src/tests/`).

### 4. Navigation via `useNavigate` hook
**Rationale:** The button uses programmatic navigation (`useNavigate`) rather than wrapping in a `<Link>`. This keeps the button as a standard `<button>` element for better semantics and accessibility, while still navigating on click.

**Alternative considered:** `<Link to="/candidates/add">` styled as a button — viable but mixing link and button semantics can cause accessibility confusion.

## Risks / Trade-offs

- **[Risk] CRA ejection** — Adding react-router-dom is a standard dependency and doesn't require ejecting. No risk here.
- **[Trade-off] Placeholder page** — The AddCandidate placeholder is intentionally minimal (just a heading). It will be replaced entirely in UT1-005, so investing in it now would be waste.
