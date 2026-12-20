<div align="center">

# Frontend System Design

**A production-grade workbook and interactive reference of 20 frontend system design problems — part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend module.**

[![InterviewPro.info](https://img.shields.io/badge/InterviewPro.info-A2Z_Frontend-171717?style=flat-square)](https://interviewpro.info)
[![React](https://img.shields.io/badge/React-19-171717?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-171717?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-171717?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-171717?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Storybook](https://img.shields.io/badge/Storybook-11-171717?style=flat-square&logo=storybook&logoColor=white)](https://storybook.js.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-171717?style=flat-square)](LICENSE)

[Explore Problems](#curriculum) · [Quick Start](#quick-start) · [Architecture](#repository-architecture) · [Study Guides](#study-guides)

</div>

---

## Overview

**Frontend System Design** is the open-source companion workbook for the **[InterviewPro.info](https://interviewpro.info) — A2Z Frontend** module, built for senior and staff frontend engineers preparing for system design interviews and architecting complex web applications.

Each of the **20 problems** has its own folder whose `README.md` contains the full problem brief from the InterviewPro.info module: problem statement, interview scenario, functional and non-functional requirements, constraints and assumptions, expected interview discussion, and expected deliverables. Every problem also has Mermaid diagrams and its own page in the interactive explorer.

### Highlights

- **20 Interview-Ready Problems** — Grouped into four levels (Senior, Senior+, Lead, Staff) with Medium, Hard, and Very Hard difficulty and 45–60 minute interview pacing.
- **Interactive Problem Explorer** — Responsive, monochrome Notion-inspired web app with instant search, difficulty filtering, and clean URL routing (`/01-notification-system` … `/20-frontend-delivery-platform`).
- **Architecture & Data-Flow Diagrams** — Version-controlled Mermaid diagrams (`architecture.mmd` and `data-flow.mmd`) for every problem.
- **Storybook 11 + Vitest Browser Testing** — Component documentation, interaction tests (`play` functions), and automated accessibility checks (`@storybook/addon-a11y`) running in real Chromium via Playwright.
- **Strict Engineering Standards** — TypeScript strict mode, Tailwind CSS v4, and `oxlint` for fast static analysis.

---

## Curriculum

The 20 problems follow the four levels of the InterviewPro.info A2Z Frontend roadmap, from core frontend architecture to staff-level platform engineering. Each problem includes the problem statement, interview scenario, functional and non-functional requirements, constraints and assumptions, expected interview discussion, and expected deliverables.

### Level 1 — Core frontend architecture

**Senior · Medium**

| # | Problem | Difficulty · Level | Core concepts |
| --- | --- | --- | --- |
| 01 | [Notification System](problems/01-notification-system) | Medium · Senior+ | Component architecture, portals, queues, timers, accessibility |
| 02 | [Autocomplete Search](problems/02-autocomplete-search) | Medium · Senior+ | Debouncing, caching, race conditions, async state, accessibility |
| 03 | [Data Table & Grid](problems/03-data-table-grid) | Medium · Senior+ | Virtualization, sorting, filtering, pagination, column resizing |
| 04 | [File Explorer](problems/04-file-explorer) | Medium · Senior+ | Recursive components, normalized state, lazy loading, drag-and-drop |
| 05 | [News Feed](problems/05-news-feed) | Medium · Senior+ | Cursor pagination, caching, optimistic updates, virtualization |

### Level 2 — Complex interactive applications

**Senior+ · Hard**

| # | Problem | Difficulty · Level | Core concepts |
| --- | --- | --- | --- |
| 06 | [Rich Text Editor](problems/06-rich-text-editor) | Hard · Senior+ | Editor architecture, document model, commands, IME, selection |
| 07 | [Real-Time Chat](problems/07-realtime-chat) | Hard · Senior+ | WebSockets, message delivery, offline support, synchronization |
| 08 | [Kanban Board](problems/08-kanban-board) | Hard · Senior+ | Drag-and-drop, optimistic updates, state normalization, real-time sync |
| 09 | [Multi-Step Form Builder](problems/09-multistep-form-builder) | Hard · Senior+ | Schema-driven forms, validation, draft persistence, dynamic fields |
| 10 | [Collaborative Editor](problems/10-collaborative-editor) | Hard · Senior+ | CRDT, OT, conflict resolution, presence, real-time collaboration |

### Level 3 — Advanced frontend architecture

**Lead · Hard**

| # | Problem | Difficulty · Level | Core concepts |
| --- | --- | --- | --- |
| 11 | [Design System](problems/11-design-system) | Hard · Lead+ | Design tokens, theming, headless UI, accessibility, versioning |
| 12 | [State Management Library](problems/12-state-management-library) | Hard · Lead+ | External stores, subscriptions, selectors, concurrency, caching |
| 13 | [Micro-Frontend Platform](problems/13-micro-frontend-platform) | Hard · Lead+ | Module Federation, runtime composition, routing, deployment isolation |
| 14 | [Frontend SDK Platform](problems/14-frontend-sdk-platform) | Hard · Lead+ | SDK architecture, event batching, retries, fault isolation, npm/CDN |
| 15 | [High-Traffic E-Commerce](problems/15-high-traffic-ecommerce) | Hard · Lead+ | SSR, streaming, hydration, ISR, edge caching, Core Web Vitals |

### Level 4 — Staff-level frontend platform engineering

**Staff · Very Hard**

| # | Problem | Difficulty · Level | Core concepts |
| --- | --- | --- | --- |
| 16 | [Offline-First App](problems/16-offline-first-app) | Very Hard · Staff+ | Service workers, IndexedDB, local-first architecture, background sync |
| 17 | [Browser IDE](problems/17-browser-ide) | Very Hard · Staff+ | Web Workers, sandboxing, editor architecture, language services |
| 18 | [Frontend Observability](problems/18-frontend-observability) | Very Hard · Staff+ | RUM, telemetry, error tracking, profiling, performance budgets |
| 19 | [Multi-Tenant Platform](problems/19-multitenant-platform) | Very Hard · Staff+ | Tenant isolation, RBAC, configuration, customization, white-labeling |
| 20 | [Frontend Delivery Platform](problems/20-frontend-delivery-platform) | Very Hard · Staff+ | Build systems, CI/CD, CDN, edge rendering, caching, security, governance |

Solutions and working prototypes for every problem are **coming soon**.

### Project Status

| Area | Status |
| --- | --- |
| Problem briefs and requirements (20/20) | ✅ Complete |
| Interactive problem explorer (search, filters, per-problem pages) | ✅ Complete |
| Storybook stories and browser tests for every problem page | ✅ Complete |
| Architecture and data-flow diagrams | ✅ Available |
| Solutions and working prototypes | 🚧 Coming soon |

---

## Quick Start

### Prerequisites

- **Node.js** 20+
- **npm** 10+

### Run Locally

```bash
git clone https://github.com/<your-username>/frontend-system-design.git
cd frontend-system-design
npm install

npm run dev         # App explorer at http://localhost:5173
npm run storybook   # Storybook workshop at http://localhost:6006
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run storybook` | Launch Storybook on port `6006` |
| `npm run build-storybook` | Build a static Storybook site |
| `npm run test` | Run Storybook interaction tests in Playwright Chromium |
| `npm run test:chrome` | Run Storybook interaction tests using installed Google Chrome |
| `npm run typecheck` | Run TypeScript type-checking (`tsc -b`) |
| `npm run lint` | Run `oxlint` static analysis |

> **Note:** Before running `npm run test` for the first time, install Playwright's browser with `npx playwright install chromium`. On macOS 12, use `npm run test:chrome` with Google Chrome installed.

---

## Repository Architecture

```text
frontend-system-design/
├── docs/                # Study roadmap, tech stack, architecture guidelines, interview strategy
├── problems/            # 20 self-contained problem modules + problems/index.ts metadata
│   └── 01-notification-system/
│       ├── README.md          # Problem details and requirements
│       ├── diagrams/
│       │   ├── architecture.mmd   # Mermaid architecture diagram
│       │   └── data-flow.mmd      # Mermaid data-flow diagram
│       └── src/
│           ├── App.tsx            # Problem page in the explorer
│           └── App.stories.tsx    # Storybook story
├── shared/              # Reusable UI primitives (Button, ProblemOverview), hooks, utilities, types
├── src/                 # App shell with search, difficulty filter, and lazy-loaded problem routing
└── .storybook/          # Storybook 11 configuration (Vitest, a11y, docs)
```

Path aliases are configured in `tsconfig.app.json` and `vite.config.ts`:
- `@shared/*` → `shared/*`
- `@problems/*` → `problems/*`

---

## Study Guides

- [Roadmap](docs/roadmap.md) — The four interview levels, the problems in each, and per-problem milestones
- [Technology Stack](docs/technology-stack.md) — Tools used in this repo and common interview alternatives
- [Architecture Guidelines](docs/architecture-guidelines.md) — Layering, state modeling, performance, accessibility, and security principles
- [Interview Strategy](docs/interview-strategy.md) — Pacing a 45–60 minute interview with the RADIO framework

---

## Contributing

Contributions, design improvements, and interactive prototypes are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Licensed under the [MIT License](LICENSE).
# frontend-system-design
