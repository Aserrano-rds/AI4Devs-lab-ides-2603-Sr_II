# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

LTI - Talent Tracking System. Full-stack TypeScript application with a React frontend and Express backend, using PostgreSQL with Prisma ORM.

## Architecture

- **backend/** — Express.js API server (port 3010). Entry point: `src/index.ts`. Prisma for DB access. Swagger libraries installed but not yet wired up.
- **frontend/** — Create React App (port 3000). Standard CRA structure with TypeScript.
- **Database** — PostgreSQL via Docker (port 5432). Prisma schema at `backend/prisma/schema.prisma`. No migrations created yet.

## Commands

### Database
```bash
docker-compose up -d          # Start PostgreSQL
docker-compose down           # Stop PostgreSQL
```

### Backend (run from `backend/`)
```bash
npm install
npm run dev                   # Dev server with ts-node-dev
npm run build                 # Compile TS → dist/
npm start                     # Run compiled output
npm run prisma:generate       # Regenerate Prisma Client after schema changes
npm run prisma:init           # Initialize Prisma
npm test                      # Run Jest tests
```

### Frontend (run from `frontend/`)
```bash
npm install
npm start                     # Dev server
npm run build                 # Production build
npm test                      # Run Jest tests
```

## Testing

### Stack

| Capa | Framework | Librerías complementarias |
|------|-----------|--------------------------|
| Backend | Jest 29 + ts-jest | Supertest 7 (HTTP assertions) |
| Frontend | Jest (via react-scripts) + ts-jest | @testing-library/react 13, @testing-library/jest-dom 5, @testing-library/user-event 13 |

### Ejecutar tests

```bash
# Backend (desde backend/)
npm test                      # Ejecuta toda la suite
npx jest --watch              # Modo watch (re-ejecuta al guardar)
npx jest --coverage           # Ejecuta con reporte de cobertura
npx jest path/to/file.test.ts # Ejecuta un archivo específico

# Frontend (desde frontend/)
npm test                      # Ejecuta toda la suite (usa jest.config.js)
npx jest --watch              # Modo watch
npx jest --coverage           # Ejecuta con reporte de cobertura
```

### Ubicación y convenciones de archivos

- **Backend:** `backend/src/tests/` — Config: `backend/jest.config.js`
- **Frontend:** `frontend/src/tests/` — Config: `frontend/jest.config.js`
- **Patrón de archivos:** `(tests/.*|(\\.|/)(test|spec))\\.[tj]sx?$`
- **Nomenclatura:** `<módulo>.test.ts` para backend, `<Componente>.test.tsx` para frontend

### Configuración Jest

Ambos proyectos usan `ts-jest` como transformer para compilar TypeScript en los tests:

```js
// Estructura base compartida (backend y frontend)
{
  roots: ['<rootDir>/src'],          // backend busca en todo src/
  // roots: ['<rootDir>/src/tests/'], // frontend busca solo en src/tests/
  transform: { '^.+\\.tsx?$': 'ts-jest' },
  testRegex: '(/tests/.*|(\\.|/)(test|spec))\\.tsx?$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
}
```

### Setup de tests

- **Frontend:** `frontend/src/setupTests.ts` importa `@testing-library/jest-dom` para matchers extendidos (`toBeInTheDocument()`, `toHaveTextContent()`, etc.)
- **Backend:** No tiene archivo de setup global. Si se necesita (ej. limpiar BD entre tests), crear `backend/src/tests/setup.ts` y referenciarlo en `jest.config.js` con `setupFilesAfterSetup`.

### Patrones de testing

**Backend — Tests de integración (Supertest):**
```typescript
import request from 'supertest';
import { app } from '../index';

describe('POST /api/resource', () => {
  it('crea recurso con datos válidos', async () => {
    const response = await request(app)
      .post('/api/resource')
      .send({ field: 'value' });
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});
```

**Frontend — Tests de componentes (React Testing Library):**
```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MyComponent from '../MyComponent';

test('muestra el formulario y responde a interacción', async () => {
  render(<MyComponent />);
  expect(screen.getByRole('button', { name: /enviar/i })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: /enviar/i }));
  expect(screen.getByText(/éxito/i)).toBeInTheDocument();
});
```

### Buenas prácticas del proyecto

- Tests deben ser **independientes**: no depender del orden de ejecución ni del estado dejado por otros tests.
- **Backend:** Usar Supertest para tests de endpoints (integración). Para tests unitarios de servicios, mockear Prisma Client.
- **Frontend:** Preferir queries por rol (`getByRole`) y texto (`getByText`) sobre selectores de implementación (`getByTestId`). Usar `userEvent` sobre `fireEvent` para simular interacciones realistas.
- **No commitear** archivos `.env.test` con credenciales reales.
- Cada nuevo endpoint o componente debe incluir al menos: happy path + validación de errores + caso edge.

## Code Style

- Prettier: single quotes, trailing commas (`all`)
- ESLint extends `plugin:prettier/recommended`
- TypeScript strict mode in both backend and frontend
- Both projects target ES5

## Agents

> **RULE: Only use project-specific agents.** Do NOT use MANIFEST specialist agents (wire, veil, bunker, cipher, breach, signal, nomad, witness) in this project. This applies everywhere: implementation, OpenSpec artifacts (tasks.md, proposal.md, etc.), and subagent spawning. Always use the project agents listed below instead.

Three project-specific agents are defined in `.claude/agents/`:

| Agent | File | When to use |
|-------|------|-------------|
| **backend-developer** | `.claude/agents/backend-developer.md` | Backend work: Express.js controllers, services, routes, middleware, DTOs, and unit tests. |
| **frontend-developer** | `.claude/agents/frontend-developer.md` | Frontend work: React components, services, hooks, routing, forms, and specs. |
| **database-developer** | `.claude/agents/database-developer.md` | Database work: PostgreSQL, Prisma schema design, migrations, seeding, indexing, and data integrity. |

### How to spawn

Use `subagent_type: "general-purpose"` and include the relevant `.claude/agents/*.md` file as context in the prompt. Example mapping:
- Backend tasks → reference `backend-developer.md`
- Frontend tasks → reference `frontend-developer.md`
- Database/Prisma tasks → reference `database-developer.md`

### Agent workflow

1. **Plan** — Use OpenSpec (`/opsx:new` or `/opsx:ff`) to create change artifacts before implementation.
2. **Implement** — Spawn the relevant project agents in parallel for each affected layer.
3. **Verify** — Run tests and type-checks after implementation.

## Technical Documentation — context7 MCP

**Always use the context7 MCP server** to fetch current library/framework documentation before implementing or answering technical questions. This applies even for well-known libraries.

```
# Usage pattern:
1. mcp__context7__resolve-library-id  → find the library ID
2. mcp__context7__query-docs          → fetch relevant documentation
```

Use context7 for:
- API syntax, configuration, and usage patterns (React, Express, Prisma, TypeScript, etc.)
- Version migration and breaking changes
- Library-specific debugging and setup
- CLI tool usage and options

Do NOT use context7 for: refactoring decisions, business logic, code review, or general programming concepts.

## OpenSpec Workflow

This project uses the OpenSpec artifact-driven workflow for managing changes. Available commands:

- `/opsx:explore` — Think through ideas, investigate problems, clarify requirements
- `/opsx:new` — Start a new change with structured artifacts
- `/opsx:continue` — Continue working on a change, create next artifact
- `/opsx:ff` — Fast-forward: create all artifacts in one go
- `/opsx:apply` — Implement tasks from an OpenSpec change
- `/opsx:verify` — Verify implementation matches change artifacts
- `/opsx:archive` — Archive a completed change
- `/opsx:sync` — Sync delta specs to main specs

Prefer using OpenSpec for non-trivial changes to maintain traceability and structure.
