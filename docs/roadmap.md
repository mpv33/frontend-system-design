# Roadmap

The 20 problems follow the four levels of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend roadmap. Each level builds on the previous one, from core frontend architecture to staff-level platform engineering. Work through them in order.

## Level 1 — Core frontend architecture

**Audience:** Senior · **Difficulty:** Medium · **Duration:** 45–60 min

| # | Problem | Core concepts |
| --- | --- | --- |
| 01 | [Notification System](../problems/01-notification-system) | Component architecture, portals, queues, timers, accessibility |
| 02 | [Autocomplete Search](../problems/02-autocomplete-search) | Debouncing, caching, race conditions, async state, accessibility |
| 03 | [Data Table & Grid](../problems/03-data-table-grid) | Virtualization, sorting, filtering, pagination, column resizing |
| 04 | [File Explorer](../problems/04-file-explorer) | Recursive components, normalized state, lazy loading, drag-and-drop |
| 05 | [News Feed](../problems/05-news-feed) | Cursor pagination, caching, optimistic updates, virtualization |

## Level 2 — Complex interactive applications

**Audience:** Senior+ · **Difficulty:** Hard · **Duration:** 45–60 min

| # | Problem | Core concepts |
| --- | --- | --- |
| 06 | [Rich Text Editor](../problems/06-rich-text-editor) | Editor architecture, document model, commands, IME, selection |
| 07 | [Real-Time Chat](../problems/07-realtime-chat) | WebSockets, message delivery, offline support, synchronization |
| 08 | [Kanban Board](../problems/08-kanban-board) | Drag-and-drop, optimistic updates, state normalization, real-time sync |
| 09 | [Multi-Step Form Builder](../problems/09-multistep-form-builder) | Schema-driven forms, validation, draft persistence, dynamic fields |
| 10 | [Collaborative Editor](../problems/10-collaborative-editor) | CRDT, OT, conflict resolution, presence, real-time collaboration |

## Level 3 — Advanced frontend architecture

**Audience:** Lead · **Difficulty:** Hard · **Duration:** 45–60 min

| # | Problem | Core concepts |
| --- | --- | --- |
| 11 | [Design System](../problems/11-design-system) | Design tokens, theming, headless UI, accessibility, versioning |
| 12 | [State Management Library](../problems/12-state-management-library) | External stores, subscriptions, selectors, concurrency, caching |
| 13 | [Micro-Frontend Platform](../problems/13-micro-frontend-platform) | Module Federation, runtime composition, routing, deployment isolation |
| 14 | [Frontend SDK Platform](../problems/14-frontend-sdk-platform) | SDK architecture, event batching, retries, fault isolation, npm/CDN |
| 15 | [High-Traffic E-Commerce](../problems/15-high-traffic-ecommerce) | SSR, streaming, hydration, ISR, edge caching, Core Web Vitals |

## Level 4 — Staff-level frontend platform engineering

**Audience:** Staff · **Difficulty:** Very Hard · **Duration:** 60 min

| # | Problem | Core concepts |
| --- | --- | --- |
| 16 | [Offline-First App](../problems/16-offline-first-app) | Service workers, IndexedDB, local-first architecture, background sync |
| 17 | [Browser IDE](../problems/17-browser-ide) | Web Workers, sandboxing, editor architecture, language services |
| 18 | [Frontend Observability](../problems/18-frontend-observability) | RUM, telemetry, error tracking, profiling, performance budgets |
| 19 | [Multi-Tenant Platform](../problems/19-multitenant-platform) | Tenant isolation, RBAC, configuration, customization, white-labeling |
| 20 | [Frontend Delivery Platform](../problems/20-frontend-delivery-platform) | Build systems, CI/CD, CDN, edge rendering, caching, security, governance |

## How to Practice a Problem

1. Read the problem's `README.md` and set a timer for the interview duration.
2. Clarify ambiguous requirements and agree on scope.
3. Sketch the architecture and data flow, then compare with the problem's `diagrams/`.
4. Answer each question in **Expected Interview Discussion** out loud.
5. Check your answer against **Expected Deliverables**.

## Milestones per Problem

- [ ] Requirements clarified and scope agreed
- [ ] Architecture and data-flow diagrams
- [ ] Data model and API contract
- [ ] Performance, accessibility, and edge cases covered
- [ ] Trade-offs documented
- [ ] Working prototype with Storybook stories (solutions coming soon)
