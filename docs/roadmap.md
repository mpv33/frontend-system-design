# Roadmap

The problems are ordered from foundational UI patterns to platform-level design. Work through them in phases.

## Phase 1 – Foundations (problems 01–05)

Core client concerns: rendering lists, async data, keyboard accessibility.

- 01 Notification System – queues, live regions, delivery channels
- 02 Autocomplete Search – debouncing, cancellation, caching, combobox a11y
- 03 Data Table / Grid – virtualization, sort/filter, pagination
- 04 File Explorer – tree data, lazy loading, drag and drop
- 05 News Feed – cursor pagination, infinite scroll, optimistic updates

## Phase 2 – Complex interactive apps (problems 06–10)

Rich state, real-time data and concurrency.

- 06 Rich Text Editor – document model, selection, undo/redo
- 07 Real-time Chat – WebSockets, ordering, reconnection
- 08 Kanban Board – ordering, drag and drop, optimistic moves
- 09 Multi-step Form Builder – schema-driven UI, validation, drafts
- 10 Collaborative Editor – OT/CRDT, presence, offline merge

## Phase 3 – Libraries and platforms (problems 11–15)

Designing for other developers and for scale.

- 11 Design System – tokens, theming, component APIs, distribution
- 12 State Management Library – stores, selectors, middleware
- 13 Micro-frontend Platform – composition, shared deps, deployments
- 14 Frontend SDK Platform – embeddable scripts, isolation, versioning
- 15 High-traffic E-commerce – rendering strategy, Web Vitals, caching

## Phase 4 – Infrastructure and operations (problems 16–20)

Reliability, tooling and delivery.

- 16 Offline-first App – service workers, IndexedDB, sync
- 17 Browser IDE – workers, sandboxing, virtual file system
- 18 Frontend Observability – errors, RUM, sampling, privacy
- 19 Multi-tenant Platform – tenant resolution, theming, feature flags
- 20 Frontend Delivery Platform – CI/CD, rollouts, preview environments

## Milestones per problem

- [ ] Requirements and scope written
- [ ] Architecture diagram
- [ ] Data model and API contract
- [ ] Prototype component(s) with Storybook stories
- [ ] Optimizations and trade-offs documented
