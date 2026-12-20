# Technology Stack

## In this repository

| Area | Choice | Why |
| --- | --- | --- |
| UI library | React 19 | Industry standard; concurrent features, `useSyncExternalStore`, transitions |
| Language | TypeScript (strict) | Types make data models and component APIs explicit |
| Build tool | Vite | Fast dev server, native ESM, simple config |
| Styling | Tailwind CSS v4 | Utility-first, design tokens via `@theme`, zero runtime |
| Component workshop | Storybook | Isolated development, docs, a11y checks, interaction tests |
| Testing | Vitest + Playwright (browser mode) | Runs stories as real-browser tests |
| Linting | oxlint | Very fast linting |

## Commonly discussed in interviews

| Concern | Options |
| --- | --- |
| Server state | TanStack Query, SWR, RTK Query, Apollo/Relay (GraphQL) |
| Client state | Context + reducers, Zustand, Redux Toolkit, Jotai, signals |
| Rendering | CSR, SSR, SSG, ISR, streaming SSR, React Server Components |
| Meta-frameworks | Next.js, Remix/React Router, Astro |
| Real-time | Polling, long polling, Server-Sent Events, WebSockets, WebRTC |
| Storage | `localStorage`, `sessionStorage`, IndexedDB, Cache API, OPFS |
| Offline | Service workers, Workbox, Background Sync |
| Collaboration | Yjs, Automerge (CRDTs), ShareDB (OT) |
| Virtualization | TanStack Virtual, react-window |
| Micro-frontends | Module Federation, import maps, single-spa, iframes |
| Observability | Sentry, OpenTelemetry, Web Vitals, Datadog RUM |
| Delivery | CDNs, edge functions, feature flags, canary releases |

## Choosing technology in an interview

Always justify choices with requirements, not popularity. State the trade-off: what you gain, what you give up, and when you'd switch.
