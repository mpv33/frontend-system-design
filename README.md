<div align="center">

# Frontend System Design

**20 real-world frontend system design problems — structured briefs, architecture diagrams, and an interactive React + Storybook workspace.**

Part of the **[InterviewPro.info](https://interviewpro.info) — A2Z Frontend** module.

[![InterviewPro.info](https://img.shields.io/badge/InterviewPro.info-A2Z_Frontend-171717?style=flat-square)](https://interviewpro.info)
[![React](https://img.shields.io/badge/React-19-171717?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-171717?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-171717?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-171717?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Storybook](https://img.shields.io/badge/Storybook-11-171717?style=flat-square&logo=storybook&logoColor=white)](https://storybook.js.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-171717?style=flat-square)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-171717?style=flat-square&logo=vercel&logoColor=white)](https://frontend-system-design-lovat.vercel.app/)

[Live Demo](https://frontend-system-design-lovat.vercel.app/) · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/) · [Problems](#curriculum) · [Quick Start](#quick-start) · [Structure](#structure) · [Study Guides](#study-guides)

</div>

---

## Why This Repo

Built for **Senior, Lead, and Staff** frontend engineers preparing for system design interviews and designing large-scale web apps.

- **20 Interview-Grade Problems** — Progressive 4-level roadmap from core UI architecture to staff-level platform engineering (45–60 min pacing).
- **Complete Problem Briefs** — Every problem includes the statement, interview scenario, functional & non-functional requirements, constraints, expected discussion, and deliverables.
- **Interactive Split-Screen Explorer** — Searchable, filterable monochrome app with clean URLs (`/01-notification-system` … `/20-frontend-delivery-platform`), problem brief on the left (40%) and solution workspace on the right (60%).
- **Diagrams & Storybook Tests** — Mermaid architecture/data-flow diagrams and Storybook 11 interaction + a11y tests in real Chromium.

### How to Practice

1. **Pick a problem** from the curriculum below, or open it in the [live explorer](https://frontend-system-design-lovat.vercel.app/).
2. **Set a timer** for its interview duration (45–60 min) and read only the brief and requirements.
3. **Design out loud** — clarify scope, sketch architecture and data flow, then answer every *Expected Interview Discussion* question.
4. **Self-review** against the *Expected Deliverables* checklist and the problem's diagrams.

> **Status:** All 20 problem briefs, diagrams, explorer pages, and tests are live. **Interactive solutions & working prototypes are coming soon.**

---

## Curriculum

### Level 1 — Core Frontend Architecture *(Senior · Medium)*

| # | Problem | Level | Core concepts | Live |
| --- | --- | --- | --- | --- |
| 01 | [Notification System](problems/01-notification-system) | Senior+ | Portals, queues, timers, accessibility | [Open ↗](https://frontend-system-design-lovat.vercel.app/01-notification-system) |
| 02 | [Autocomplete Search](problems/02-autocomplete-search) | Senior+ | Debouncing, caching, race conditions, combobox a11y | [Open ↗](https://frontend-system-design-lovat.vercel.app/02-autocomplete-search) |
| 03 | [Data Table & Grid](problems/03-data-table-grid) | Senior+ | Virtualization, sorting, filtering, pagination, resizing | [Open ↗](https://frontend-system-design-lovat.vercel.app/03-data-table-grid) |
| 04 | [File Explorer](problems/04-file-explorer) | Senior+ | Recursive trees, normalized state, lazy loading, DnD | [Open ↗](https://frontend-system-design-lovat.vercel.app/04-file-explorer) |
| 05 | [News Feed](problems/05-news-feed) | Senior+ | Cursor pagination, caching, optimistic updates, virtualization | [Open ↗](https://frontend-system-design-lovat.vercel.app/05-news-feed) |

### Level 2 — Complex Interactive Applications *(Senior+ · Hard)*

| # | Problem | Level | Core concepts | Live |
| --- | --- | --- | --- | --- |
| 06 | [Rich Text Editor](problems/06-rich-text-editor) | Senior+ | Document model, commands, selection, IME, undo/redo | [Open ↗](https://frontend-system-design-lovat.vercel.app/06-rich-text-editor) |
| 07 | [Real-Time Chat](problems/07-realtime-chat) | Senior+ | WebSockets, delivery guarantees, offline sync, ordering | [Open ↗](https://frontend-system-design-lovat.vercel.app/07-realtime-chat) |
| 08 | [Kanban Board](problems/08-kanban-board) | Senior+ | Drag-and-drop, optimistic moves, normalization, live sync | [Open ↗](https://frontend-system-design-lovat.vercel.app/08-kanban-board) |
| 09 | [Multi-Step Form Builder](problems/09-multistep-form-builder) | Senior+ | Schema-driven forms, validation, draft persistence | [Open ↗](https://frontend-system-design-lovat.vercel.app/09-multistep-form-builder) |
| 10 | [Collaborative Editor](problems/10-collaborative-editor) | Senior+ | CRDT, OT, conflict resolution, presence | [Open ↗](https://frontend-system-design-lovat.vercel.app/10-collaborative-editor) |

### Level 3 — Advanced Frontend Architecture *(Lead · Hard)*

| # | Problem | Level | Core concepts | Live |
| --- | --- | --- | --- | --- |
| 11 | [Design System](problems/11-design-system) | Lead+ | Design tokens, theming, headless UI, a11y, versioning | [Open ↗](https://frontend-system-design-lovat.vercel.app/11-design-system) |
| 12 | [State Management Library](problems/12-state-management-library) | Lead+ | External stores, subscriptions, selectors, concurrency | [Open ↗](https://frontend-system-design-lovat.vercel.app/12-state-management-library) |
| 13 | [Micro-Frontend Platform](problems/13-micro-frontend-platform) | Lead+ | Module Federation, runtime composition, routing, isolation | [Open ↗](https://frontend-system-design-lovat.vercel.app/13-micro-frontend-platform) |
| 14 | [Frontend SDK Platform](problems/14-frontend-sdk-platform) | Lead+ | Event batching, retries, fault isolation, npm/CDN | [Open ↗](https://frontend-system-design-lovat.vercel.app/14-frontend-sdk-platform) |
| 15 | [High-Traffic E-Commerce](problems/15-high-traffic-ecommerce) | Lead+ | SSR, streaming, hydration, ISR, edge caching, Web Vitals | [Open ↗](https://frontend-system-design-lovat.vercel.app/15-high-traffic-ecommerce) |

### Level 4 — Staff-Level Platform Engineering *(Staff · Very Hard)*

| # | Problem | Level | Core concepts | Live |
| --- | --- | --- | --- | --- |
| 16 | [Offline-First App](problems/16-offline-first-app) | Staff+ | Service workers, IndexedDB, local-first, background sync | [Open ↗](https://frontend-system-design-lovat.vercel.app/16-offline-first-app) |
| 17 | [Browser IDE](problems/17-browser-ide) | Staff+ | Web Workers, sandboxing, editor architecture, LSP | [Open ↗](https://frontend-system-design-lovat.vercel.app/17-browser-ide) |
| 18 | [Frontend Observability](problems/18-frontend-observability) | Staff+ | RUM, telemetry, error tracking, profiling, budgets | [Open ↗](https://frontend-system-design-lovat.vercel.app/18-frontend-observability) |
| 19 | [Multi-Tenant Platform](problems/19-multitenant-platform) | Staff+ | Tenant isolation, RBAC, config, white-labeling | [Open ↗](https://frontend-system-design-lovat.vercel.app/19-multitenant-platform) |
| 20 | [Frontend Delivery Platform](problems/20-frontend-delivery-platform) | Staff+ | Build systems, CI/CD, CDN, edge rendering, governance | [Open ↗](https://frontend-system-design-lovat.vercel.app/20-frontend-delivery-platform) |

---

## Quick Start

Requires **Node.js 20+** and **npm 10+**.

```bash
git clone https://github.com/mpv33/frontend-system-design.git
cd frontend-system-design
npm install

npm run dev         # Explorer at http://localhost:5173
npm run storybook   # Storybook at http://localhost:6006
```

| Script | Purpose |
| --- | --- |
| `npm run dev` / `build` / `preview` | Run, build, or preview the Vite app |
| `npm run storybook` / `build-storybook` | Run or build Storybook 11 |
| `npm run test` / `test:chrome` | Run Storybook interaction & a11y tests (`test:chrome` for macOS 12) |
| `npm run typecheck` / `lint` | TypeScript strict check (`tsc -b`) and `oxlint` |
| `npm run build:deploy` | Build the app to `dist/` and Storybook to `dist/storybook/` |

### Deployment

The site is deployed on [Vercel](https://vercel.com) from this GitHub repo. `vercel.json` sets the build command (`npm run build:deploy`), the output directory (`dist`), and the rewrite that serves clean problem URLs such as `/01-notification-system`.

- **App:** [https://frontend-system-design-lovat.vercel.app/](https://frontend-system-design-lovat.vercel.app/)
- **Storybook:** [https://frontend-system-design-lovat.vercel.app/storybook/](https://frontend-system-design-lovat.vercel.app/storybook/)

Every problem page has its own URL, for example [`/01-notification-system`](https://frontend-system-design-lovat.vercel.app/01-notification-system).

To deploy your own copy: import the repo in Vercel, keep the framework preset as **Other**, and leave the build settings to `vercel.json`. Every push to the default branch then redeploys.

---

## Structure

```text
frontend-system-design/
├── docs/                # Roadmap, stack, architecture guidelines, interview strategy
├── problems/            # 20 self-contained problems + problems/index.ts metadata
│   └── 01-notification-system/
│       ├── README.md        # Full problem brief & requirements
│       ├── diagrams/        # architecture.mmd, data-flow.mmd
│       └── src/             # App.tsx (split view) + App.stories.tsx
├── shared/              # Button, Navbar, Footer, ProblemOverview, hooks, utilities, types
├── src/                 # App shell (search, filters, clean-URL lazy routing)
└── .storybook/          # Storybook 11 + Vitest + a11y config
```

Path aliases: `@shared/*` → `shared/*`, `@problems/*` → `problems/*`.

---

## Study Guides

- **[Roadmap](docs/roadmap.md)** — Four-level progression and practice loop
- **[Interview Strategy](docs/interview-strategy.md)** — Pacing a 45–60 min interview with RADIO
- **[Architecture Guidelines](docs/architecture-guidelines.md)** — State, performance, accessibility, and security
- **[Technology Stack](docs/technology-stack.md)** — Repo stack and common interview trade-offs

---

## Contributing & License

Contributions and interactive prototypes are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).  
Licensed under the [MIT License](LICENSE).
