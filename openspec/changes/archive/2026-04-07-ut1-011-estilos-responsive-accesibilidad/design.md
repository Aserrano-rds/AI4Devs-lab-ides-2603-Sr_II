## Context

The candidate form and dashboard are fully functional but styled exclusively with inline React `style={{}}` objects. There is no responsive design — the layout is identical on all viewports. Accessibility foundations exist (labels with `htmlFor`, `aria-required`, `role="alert"` on errors/notifications) but gaps remain: no `aria-invalid`, no `aria-describedby` linking errors to fields, and no verified color contrast compliance.

CRA supports CSS modules out of the box (`*.module.css` imports are auto-scoped). No additional dependencies are needed.

## Goals / Non-Goals

**Goals:**

- Migrate all inline styles to co-located CSS module files for maintainability.
- Implement responsive layout across three breakpoints: mobile (< 768px), tablet (768–1024px), desktop (> 1024px).
- Close WCAG 2.1 AA accessibility gaps: `aria-invalid`, `aria-describedby`, visible focus indicators, color contrast ≥ 4.5:1, full keyboard navigation.
- Add accessibility-focused tests.

**Non-Goals:**

- Installing a CSS framework (Tailwind, Bootstrap, etc.) — plain CSS modules are sufficient.
- Dark mode or theme switching.
- Animations or transitions beyond simple hover/focus state changes.
- Changes to form logic, validation rules, or API integration.

## Decisions

### 1. CSS Modules over other styling approaches

**Choice:** Co-located `*.module.css` files imported as `styles` objects.

**Alternatives considered:**
- **Styled-components / Emotion** — Adds a runtime dependency, overkill for this scope.
- **Tailwind CSS** — Requires PostCSS config changes and CRA eject or craco; heavy for a focused ticket.
- **Global CSS files** — Risk of class name collisions across components.

**Rationale:** CSS modules are zero-config in CRA, provide scoped class names, and keep styles co-located with components. The team can adopt a framework later without migration friction.

### 2. Mobile-first responsive approach

**Choice:** Base styles target mobile, with `@media (min-width: 768px)` and `@media (min-width: 1024px)` breakpoints for tablet and desktop.

**Rationale:** Mobile-first ensures the narrowest viewport works by default. Progressive enhancement adds layout refinements for larger screens.

### 3. ARIA attribute placement in component TSX

**Choice:** Add `aria-invalid` and `aria-describedby` directly in the existing component JSX, referencing error message elements by ID convention (`{fieldName}-error`).

**Rationale:** Keeps accessibility co-located with the markup. No wrapper components or HOCs needed.

### 4. Focus indicator strategy

**Choice:** Use CSS `:focus-visible` pseudo-class with a visible outline (2px solid, high-contrast color) on all interactive elements. Remove default outline only when replacing with a custom visible indicator.

**Rationale:** `:focus-visible` shows focus rings for keyboard users but not for mouse clicks, matching modern UX expectations while maintaining accessibility.

## Risks / Trade-offs

- **[Inline-to-module migration breadth]** → Every component file changes. Mitigated by: each component is small and self-contained; changes are mechanical (remove `style={{}}`, add `className`).
- **[CSS specificity conflicts with CRA defaults]** → `index.css` and `App.css` have global rules. Mitigated by: CSS modules generate scoped class names that won't conflict. Clean up unused CRA boilerplate styles.
- **[Color contrast verification]** → We pick colors that pass AA but can't fully verify without a contrast checker tool at runtime. Mitigated by: use well-known AA-compliant color pairs (e.g., `#d32f2f` on white for errors, `#2e7d32` on white for success).
