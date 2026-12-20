# 12. State Management Library

> Design a global state management library like Zustand, Redux, or Jotai with external stores, selector subscriptions, concurrent rendering safety via useSyncExternalStore, middleware, and SSR isolation.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Lead+ | 45–60 min | Level 3 — Advanced frontend architecture |

**Core concepts:** External stores · subscriptions · selectors · concurrency · caching  
**Tags:** `State Management` · `React` · `TypeScript` · `useSyncExternalStore` · `Middleware` · `Performance`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/12-state-management-library)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

## Contents

1. [Problem Statement](#1-problem-statement)
2. [Interview Scenario](#2-interview-scenario)
3. [Functional Requirements](#3-functional-requirements)
4. [Non-Functional Requirements](#4-non-functional-requirements)
5. [Constraints and Assumptions](#5-constraints-and-assumptions)
6. [Expected Interview Discussion](#6-expected-interview-discussion)
7. [Expected Deliverables](#7-expected-deliverables)
8. [Solution](#solution)
9. [Run Locally](#run-locally)

---

## 1. Problem Statement

**Brief:** Design and build a global state management library for React applications.

The library should let different parts of an application share and update state, such as the current user, shopping cart, preferences, or UI settings, without passing data manually through many layers of components.

**Examples:**

- A header displays the number of items in the shopping cart.
- A settings page updates a theme preference used across the app.
- A component updates only when the specific data it uses changes.
- A non-React module (such as an API client) reads and updates shared state.
- User preferences are saved and restored across page reloads.

The library should be simple to use, fast, predictable, and safe to use with modern React features.

**Your task:** Your task is to design a state management library that is efficient, extensible, and reliable for large applications.

## 2. Interview Scenario

You are working on a large React application maintained by several teams.

Shared state is currently handled through deeply nested context providers. Small updates re-render large parts of the page, logic is duplicated across features, state is difficult to debug, and server-rendered pages occasionally show data belonging to another user.

The platform team has decided to build an internal state management library to be used across the application.

You have been asked to design this library.

## 3. Functional Requirements

1. Create stores that hold application state and the actions that update it.
2. Allow components to read state from a store.
3. Allow components to subscribe to only the specific part of state they use.
4. Re-render components only when the state they depend on changes.
5. Allow state to be read and updated outside React components.
6. Support derived (computed) values.
7. Support asynchronous actions such as data fetching.
8. Support extensions (middleware or plugins) for logging, persistence, and debugging tools.
9. Allow state to be persisted and restored across reloads.
10. Support server-side rendering without sharing state between users.
11. Provide strong TypeScript type inference.
12. Allow stores to be reset, for example during logout or testing.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | Updates should trigger the minimum number of re-renders. |
| **Correctness** | All components should see a consistent state, including during concurrent rendering. |
| **Simplicity** | The API should be small and easy to learn. |
| **Bundle Size** | The library should be lightweight. |
| **Extensibility** | New capabilities should be addable without changing the core. |
| **Debuggability** | State changes should be easy to trace and inspect. |
| **Safety** | State must never leak between requests or users during server rendering. |
| **Compatibility** | The library should work with current and future React versions. |

## 5. Constraints and Assumptions

- The library is built using TypeScript and targets React applications.
- The application uses modern React features, including concurrent rendering.
- Some pages are rendered on the server.
- Multiple teams will create their own stores in the same application.
- Server data caching (fetching, refetching) may be handled separately and is not the main focus.
- Assume some stores update very frequently (for example, many times per second).

## 6. Expected Interview Discussion

1. How would you approach designing this library?
2. What additional requirements would you clarify?
3. How would the library store state and notify subscribers?
4. How would you prevent unnecessary re-renders?
5. How would you keep the UI consistent during concurrent rendering?
6. How would you design the extension (middleware) system?
7. How would you make the library safe for server-side rendering?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable library architecture.
- [ ] Explain the public API, internal responsibilities, and data flow.
- [ ] Discuss subscriptions, update propagation, and extension design.
- [ ] Address performance, correctness, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/12-state-management-library
npm run storybook   # open http://localhost:6006
```

## Files

```text
12-state-management-library/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [11. Design System](../11-design-system) · [All problems](../../README.md#curriculum) · [13. Micro-Frontend Platform](../13-micro-frontend-platform) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
