# 03. Data Table / Grid

**Difficulty:** intermediate · **Tags:** `virtualization`, `sorting`, `pagination`

Design a data grid supporting sorting, filtering, pagination, column resizing and 100k+ rows.

## Key focus areas

- Row and column virtualization
- Client vs server sort/filter
- Sticky headers and resizing
- Grid keyboard navigation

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
