## 1. Setup — `frontend-developer`

- [x] 1.1 Install `react-router-dom` and `@types/react-router-dom` in `frontend/`
- [x] 1.2 Create `frontend/src/pages/` directory

## 2. Page Components — `frontend-developer`

- [x] 2.1 Create `frontend/src/pages/Dashboard.tsx` with heading and "Añadir Candidato" button using `useNavigate` to `/candidates/add`
- [x] 2.2 Create `frontend/src/pages/AddCandidate.tsx` placeholder with heading text
- [x] 2.3 Replace `App.tsx` boilerplate with `BrowserRouter`, `Routes`, and `Route` entries for `/` (Dashboard) and `/candidates/add` (AddCandidate)

## 3. Tests — `frontend-developer`

- [x] 3.1 Create `frontend/src/tests/Dashboard.test.tsx` — test that Dashboard renders the "Añadir Candidato" button
- [x] 3.2 Add test that clicking "Añadir Candidato" navigates to `/candidates/add`

## 4. Verification — `breach`

- [x] 4.1 Run `npm test` in `frontend/` and verify all tests pass
- [x] 4.2 Verify acceptance criteria: button visible, navigation works, tests green
