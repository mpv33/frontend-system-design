# 02. Autocomplete / Typeahead Search

**Difficulty:** beginner · **Tags:** `debounce`, `caching`, `combobox`

Design a search box that suggests results as the user types, with keyboard navigation and caching.

## Key focus areas

- Debouncing and request cancellation
- Race conditions between responses
- Client-side result cache
- WAI-ARIA combobox pattern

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
