# 14. Frontend SDK Platform

**Difficulty:** advanced · **Tags:** `sdk`, `embedding`, `versioning`

Design an embeddable JavaScript SDK/widget (e.g. payments, chat) that runs on third-party sites.

## Key focus areas

- Loader script and async init
- Style and script isolation
- Public API and versioning
- Bundle size budgets

---

## R — Requirements

### Functional requirements

- TODO

### Non-functional requirements

- Performance:
- Accessibility:
- Scalability:
- Supported devices / browsers:

### Out of scope

- TODO

## A — Architecture

_High-level component diagram and responsibilities._

```mermaid
flowchart LR
  UI[View layer] --> Store[Client store]
  Store --> API[API / transport layer]
  API --> Server[(Server)]
```

## D — Data model

_Client-side entities, where they live (server cache vs client state) and how they are normalized._

```ts
// TODO
```

## I — Interface (API)

_Server APIs consumed and component public APIs (props, events)._

## O — Optimizations and deep dives

- Performance:
- Network:
- Accessibility:
- Security:
- Internationalization:
- Observability:

## Implementation

Prototype components live in [`./components`](./components) with Storybook stories next to them
(`*.stories.tsx`), which Storybook picks up automatically.

## References

- TODO
