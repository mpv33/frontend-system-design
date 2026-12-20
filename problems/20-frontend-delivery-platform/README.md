# 20. Frontend Delivery Platform

> Design a global frontend delivery platform with CDN and edge rendering, CI/CD pipelines, immutable versioned deployments, progressive canary rollouts, instant rollback, and multi-region resilience.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Very Hard | Staff+ | 60 min | Level 4 — Staff-level frontend platform engineering |

**Core concepts:** Build systems · CI/CD · CDN · edge rendering · caching · security · governance  
**Tags:** `CDN & Edge` · `CI/CD` · `Progressive Delivery` · `Instant Rollback` · `Multi-Region` · `Caching`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/20-frontend-delivery-platform)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a global frontend delivery platform.

The platform should handle how all of a company's web applications are built, tested, deployed, and served to users around the world, allowing many teams to release changes safely and frequently.

**Examples:**

- An engineer opens a pull request and gets a live preview link to share with a designer.
- A team deploys to production several times a day.
- A new release is first shown to a small percentage of users before everyone gets it.
- A bad release is rolled back within seconds.
- A user in Asia loads the website as quickly as a user in the United States.

The platform should make releases fast and safe for engineers, and make websites fast and reliable for users everywhere.

**Your task:** Your task is to design a frontend delivery platform that supports rapid, safe releases and fast, highly available global delivery.

## 2. Interview Scenario

You are working at a large company with 300+ engineers building 80+ web applications.

Currently, builds take over 30 minutes, deployments are manual and risky, rolling back takes a full rebuild, users see broken pages when a deployment happens during their session, and the site went down during a regional cloud outage.

The company has decided to build a unified frontend delivery platform.

You have been asked to design this system.

## 3. Functional Requirements

1. Build and test frontend applications automatically on every change.
2. Provide a unique preview environment for every pull request.
3. Run automated quality checks (tests, performance, accessibility, bundle size) before release.
4. Deploy applications to staging and production environments.
5. Release new versions gradually to a percentage of users.
6. Automatically stop and roll back releases that cause problems.
7. Roll back to a previous version within seconds.
8. Serve applications to users from locations close to them worldwide.
9. Support both static and server-rendered pages.
10. Keep users with an open browser tab working correctly during and after a deployment.
11. Allow releases to be paused or frozen during critical business periods.
12. Provide visibility into what version is deployed where, and by whom.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Speed** | Builds and deployments should complete quickly to keep engineers productive. |
| **Safety** | Bad releases should affect as few users as possible. |
| **Availability** | Websites should remain available even during a regional outage. |
| **Performance** | Pages should load quickly for users everywhere in the world. |
| **Scalability** | The platform should support many teams, applications, and daily deployments. |
| **Security** | The build and deployment process must be protected from tampering. |
| **Auditability** | All deployments and changes should be traceable. |
| **Developer Experience** | Teams should be able to ship with minimal platform-specific knowledge. |

## 5. Constraints and Assumptions

- Applications are built primarily with React and TypeScript using modern frameworks.
- 300+ engineers deploy 80+ applications dozens of times per day.
- Users are distributed globally, and the target availability is 99.99%.
- Some applications are static, while others require server-side rendering.
- The platform can use cloud infrastructure, content delivery networks, and edge computing.
- Assume code repositories are large and shared by many teams.

## 6. Expected Interview Discussion

1. How would you approach designing this platform?
2. What additional requirements would you clarify?
3. How would you keep builds fast as the codebase grows?
4. How would you make deployments safe with gradual rollouts and fast rollbacks?
5. How would you serve applications quickly to users worldwide?
6. How would you prevent broken pages for users during deployments?
7. How would you keep the platform available during a regional outage?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable end-to-end platform architecture.
- [ ] Explain component responsibilities and the flow from code change to user.
- [ ] Discuss build, deployment, caching, rollout, and recovery strategies.
- [ ] Address performance, availability, security, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/20-frontend-delivery-platform
npm run storybook   # open http://localhost:6006
```

## Files

```text
20-frontend-delivery-platform/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [19. Multi-Tenant Platform](../19-multitenant-platform) · [All problems](../../README.md#curriculum)

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
