# 18. Frontend Observability

> Design a frontend observability platform like Sentry or Datadog RUM with error tracking, Core Web Vitals, real user monitoring, sampling, source map symbolication, and performance budgets.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Very Hard | Staff+ | 60 min | Level 4 — Staff-level frontend platform engineering |

**Core concepts:** RUM · telemetry · error tracking · profiling · performance budgets  
**Tags:** `Real User Monitoring` · `Error Tracking` · `Core Web Vitals` · `Sampling` · `Source Maps` · `Performance Budgets`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/18-frontend-observability)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a frontend observability platform.

The platform should help engineering teams understand how their web applications behave for real users, capturing errors, performance metrics, and user experience data, so problems can be detected, diagnosed, and fixed quickly.

**Examples:**

- A JavaScript error starts affecting thousands of users after a release.
- Page load times increase for users in a specific country.
- An engineer investigates an error report and needs to see the original source code line.
- A team is alerted when a key page becomes slower than its performance target.
- A team compares error rates between the current and previous release.

The platform must collect useful data from millions of users without slowing down the applications it monitors.

**Your task:** Your task is to design an observability platform that captures frontend errors and performance data at scale and turns it into actionable insights.

## 2. Interview Scenario

You are working at a company with hundreds of internal web applications used by millions of people every day.

Today, teams learn about frontend problems from customer complaints. Error logs are unreadable because the code is minified, performance regressions go unnoticed for weeks, and an earlier monitoring script was removed because it slowed pages down.

The company has decided to build an internal frontend observability platform.

You have been asked to design this system.

## 3. Functional Requirements

1. Capture JavaScript errors and unhandled promise rejections in the browser.
2. Capture page load and interaction performance metrics from real users.
3. Capture failed and slow network requests.
4. Record the user actions leading up to an error (such as clicks and navigation).
5. Show readable stack traces that point to the original source code.
6. Group similar errors into a single issue with occurrence counts.
7. Associate errors and metrics with application releases.
8. Provide dashboards to explore errors and performance by page, browser, device, and region.
9. Alert teams when error rates or performance metrics exceed defined thresholds.
10. Allow teams to define and enforce performance budgets.
11. Control how much data is collected to manage cost and volume.
12. Remove or mask sensitive user data before it is stored.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Minimal Overhead** | Data collection must not noticeably affect application performance. |
| **Scalability** | The platform must handle data from millions of users and hundreds of applications. |
| **Reliability** | Monitoring data should be delivered even during page unloads and network failures. |
| **Fault Isolation** | The monitoring code must never break the applications it monitors. |
| **Privacy** | Personal and sensitive data must be protected. |
| **Timeliness** | Critical problems should be detected and alerted on within minutes. |
| **Cost Efficiency** | Data collection and storage costs should remain manageable. |
| **Usability** | Engineers should be able to find the root cause of problems quickly. |

## 5. Constraints and Assumptions

- Monitored applications are built with various frameworks, mostly React and TypeScript.
- The platform consists of a browser library, a data ingestion pipeline, and a dashboard application.
- Hundreds of applications and millions of daily users will be monitored.
- Applications are minified in production, and source code must not be publicly exposed.
- Monitored applications release multiple times per day.
- Assume a single bad release can generate a sudden, massive spike in errors.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you capture errors and performance data in the browser without affecting performance?
4. How would you deliver monitoring data reliably?
5. How would you turn minified stack traces into readable ones securely?
6. How would you group errors and detect regressions after releases?
7. How would you control data volume and cost?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable end-to-end platform architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss data collection, ingestion, processing, and alerting strategies.
- [ ] Address performance, privacy, cost, reliability, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/18-frontend-observability
npm run storybook   # open http://localhost:6006
```

## Files

```text
18-frontend-observability/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [17. Browser IDE](../17-browser-ide) · [All problems](../../README.md#curriculum) · [19. Multi-Tenant Platform](../19-multitenant-platform) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
