# Interview Strategy

Use the **RADIO** framework to structure a 45–60 minute frontend system design interview.

| Step | Focus | Time |
| --- | --- | --- |
| **R**equirements | Clarify scope, users, functional and non-functional requirements | ~15% |
| **A**rchitecture | Components and their responsibilities, data flow | ~20% |
| **D**ata model | Entities, where state lives, normalization | ~10% |
| **I**nterface | Server APIs and component APIs | ~15% |
| **O**ptimizations | Performance, network, a11y, security, i18n, observability | ~40% |

## 1. Requirements

Ask before you design:

- Who are the users and on what devices?
- What are the core features (must-have) vs nice-to-have?
- How much data? How often does it change? Is it real-time?
- Offline support? SEO? Internationalization? Accessibility targets?

Write the agreed scope down and refer back to it.

## 2. Architecture

Draw boxes for the view, client store, API layer and server. Explain how data flows on load, on user action and on server push.

## 3. Data model

List entities and their fields. Say which state is server state (cached) and which is client-only (UI state).

## 4. Interface

Define endpoints (REST, GraphQL or WebSocket messages) including pagination and error shapes. Sketch the props of key components.

## 5. Optimizations

Pick the deep dives that matter most for this problem, for example:

- Rendering strategy and code splitting
- Virtualization and image loading
- Caching, deduplication, optimistic updates
- Keyboard navigation and screen reader support
- XSS/CSRF, CSP
- Error handling, retries, monitoring

## Tips

- Think out loud and state trade-offs explicitly.
- Start simple, then evolve the design when the interviewer adds constraints.
- Drive the conversation, but check in: "Would you like me to go deeper on X or Y?"
- Leave time for optimizations; that is where seniority shows.

## Practice loop

1. Read the problem's `README.md`, set a timer for its duration (45–60 minutes), and design the system from scratch.
2. Answer every question in **Expected Interview Discussion** and check your answer against **Expected Deliverables**.
3. Compare against the reference solutions (coming soon) and note the gaps.
4. Build a small prototype of the trickiest component in the problem's `src/` folder, with Storybook stories.
