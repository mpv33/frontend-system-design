# 13. Micro-Frontend Platform

> Design a micro-frontend platform where independent product teams deploy features at runtime into a shared shell with module federation, shared dependencies, fault isolation, and CSP security.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Lead+ | 45–60 min | Level 3 — Advanced frontend architecture |

**Core concepts:** Module Federation · runtime composition · routing · deployment isolation  
**Tags:** `Micro-Frontends` · `Module Federation` · `Runtime Composition` · `Shared Dependencies` · `Fault Isolation` · `Platform Architecture`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/13-micro-frontend-platform)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a micro-frontend platform for a large web application.

The platform should allow multiple independent teams to build, test, and release their own parts of a web application separately, while users experience a single, seamless product.

**Examples:**

- The Catalog team releases a new product page without waiting for other teams.
- The Checkout team deploys a fix several times in one day.
- All sections share the same navigation, login session, and visual style.
- A bug in the Billing section does not break the rest of the application.
- A user moves between sections owned by different teams without full page reloads.

The platform should give teams independence while keeping the product fast, consistent, and reliable.

**Your task:** Your task is to design a micro-frontend platform that enables independent delivery, consistent user experience, and fault isolation.

## 2. Interview Scenario

You are working at a company where 15+ product teams contribute to a single large web application.

All code lives in one frontend application that is released together. Releases require coordination across teams, one team's bug can block everyone's release, builds take a long time, and teams frequently conflict over shared code.

The engineering leadership has decided to move to a micro-frontend architecture.

You have been asked to design this platform.

## 3. Functional Requirements

1. Allow each team to develop and deploy its part of the application independently.
2. Compose multiple team applications into a single product for the user.
3. Provide shared navigation, layout, and authentication across all sections.
4. Route users to the correct team application based on the URL.
5. Load team applications only when they are needed.
6. Share common libraries and UI components across team applications.
7. Allow team applications to communicate with each other when necessary.
8. Prevent a failure in one team application from breaking the rest of the product.
9. Keep styles from different team applications from conflicting.
10. Allow teams to roll back their own releases independently.
11. Support running and testing a team application locally in isolation.
12. Provide visibility into which version of each team application is running.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Independence** | Teams should be able to release without coordinating with other teams. |
| **Performance** | Page load times should remain fast despite multiple applications. |
| **Consistency** | The product should look and behave as a single application. |
| **Fault Isolation** | Failures should be contained to the affected section. |
| **Security** | Loaded code should come only from trusted sources. |
| **Scalability** | The platform should support adding more teams and applications over time. |
| **Developer Experience** | Teams should be able to develop and test easily. |
| **Observability** | Problems should be traceable to the responsible team and release. |

## 5. Constraints and Assumptions

- Applications are built primarily using React and TypeScript.
- 15+ teams each own one or more product areas.
- Teams release on different schedules, from several times a day to once a week.
- Some teams may need to upgrade shared libraries at different times.
- The solution should support desktop and mobile screen sizes.
- Assume the existing application must be migrated gradually rather than rewritten all at once.

## 6. Expected Interview Discussion

1. How would you approach designing this platform?
2. What additional requirements would you clarify?
3. How would you compose multiple team applications into one product?
4. How would you share common libraries without duplicating them?
5. How would teams communicate and share state safely?
6. How would you isolate failures and styles between applications?
7. How would you keep performance acceptable as more applications are added?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable platform architecture.
- [ ] Explain component responsibilities, boundaries, and data flow.
- [ ] Discuss composition, dependency sharing, deployment, and governance.
- [ ] Address performance, security, fault isolation, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/13-micro-frontend-platform
npm run storybook   # open http://localhost:6006
```

## Files

```text
13-micro-frontend-platform/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [12. State Management Library](../12-state-management-library) · [All problems](../../README.md#curriculum) · [14. Frontend SDK Platform](../14-frontend-sdk-platform) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
