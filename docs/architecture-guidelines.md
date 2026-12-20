# Architecture Guidelines

Principles used across every problem in this repo.

## 1. Separate the layers

```
View (components) → State (client store / server cache) → Transport (API client) → Server
```

- Components render state and dispatch intent; they do not call `fetch` directly.
- Server state (cached, async, shared) and client state (UI-only) are stored separately.
- The transport layer owns retries, timeouts, auth headers and error normalization.

## 2. Model data deliberately

- Normalize entities by ID when the same entity appears in several places.
- Derive values instead of storing them twice.
- Use cursor-based pagination for feeds and lists that change while you scroll.
- Prefer stable ordering keys (for example fractional indexes) for user-ordered lists.

## 3. Design component APIs

- Keep props small and composable; prefer composition (children, slots) over configuration flags.
- Support both controlled and uncontrolled usage for inputs.
- Forward native attributes (`...props`) and refs for primitives.

## 4. Performance budget

- Track Core Web Vitals: LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Virtualize long lists; lazy-load routes, images and heavy components.
- Debounce or throttle high-frequency events; cancel stale requests.
- Move heavy computation to Web Workers.

## 5. Network resilience

- Handle loading, empty, error and partial states explicitly.
- Use optimistic updates with rollback for user-initiated mutations.
- Retry with exponential backoff and jitter; deduplicate in-flight requests.

## 6. Accessibility is a requirement

- Use semantic HTML first, ARIA second.
- Every interaction must work by keyboard and have a visible focus state.
- Announce dynamic changes with live regions.
- Check every story in the Storybook Accessibility panel.

## 7. Security

- Never inject untrusted HTML; sanitize when you must.
- Use a Content Security Policy; isolate third-party code (iframes, sandboxing).
- Keep tokens out of `localStorage` where possible; prefer HttpOnly cookies.

## 8. Observability

- Capture errors with context, report Web Vitals, and sample high-volume events.
- Scrub PII before data leaves the browser.

## Folder conventions for a problem

```
problems/NN-problem-name/
├── README.md               # Problem details and requirements
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the explorer
    └── App.stories.tsx     # Storybook story
```

Problem metadata (title, difficulty, level, tags) lives in `problems/index.ts`. Problem pages are rendered with the shared `ProblemOverview` component. When a solution is added, put its components, hooks, and stories under the problem's `src/` folder.
