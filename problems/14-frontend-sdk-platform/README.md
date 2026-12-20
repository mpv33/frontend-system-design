# 14. Frontend SDK Platform

> Design a lightweight, fault-isolated client-side analytics and feature flag SDK distributed via npm and CDN with reliable event batching, local flag evaluation, privacy controls, and semver lifecycle.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Lead+ | 45–60 min | Level 3 — Advanced frontend architecture |

**Core concepts:** SDK architecture · event batching · retries · fault isolation · npm/CDN  
**Tags:** `SDK Design` · `Feature Flags` · `Analytics` · `Event Batching` · `CDN & npm` · `Privacy`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/14-frontend-sdk-platform)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a client-side JavaScript SDK for analytics and feature flags.

The SDK will be embedded into many websites and web applications, both internal and owned by external customers, to track user behavior and control which features users see.

**Examples:**

- A product team tracks when users sign up or complete a purchase.
- A team gradually releases a new checkout flow to 10% of users.
- A marketing site loads the SDK with a simple script tag.
- A React application installs the SDK as a package.
- A user declines tracking consent, and no analytics data is collected.

The SDK must be lightweight, reliable, privacy-conscious, and must never break or slow down the website it runs on.

**Your task:** Your task is to design an SDK that delivers accurate analytics and feature flags while being safe to embed in any website.

## 2. Interview Scenario

You are working at a company that provides analytics and feature management to thousands of customers.

The current SDK is large, slows down customer pages, loses events when users close the page, causes visible content flicker when feature flags load, and once crashed several customer websites due to an unhandled error.

The company has decided to build a new version of the SDK.

You have been asked to design this system.

## 3. Functional Requirements

1. Track custom events with properties (for example, "Signed Up" or "Purchase Completed").
2. Automatically track page views.
3. Identify users and associate events with them.
4. Evaluate feature flags to decide which features a user sees.
5. Support percentage-based rollouts and user targeting rules.
6. Provide consistent flag results for the same user across sessions.
7. Update feature flags without requiring a page reload.
8. Deliver events reliably, including when the user closes the page.
9. Respect user privacy and consent choices.
10. Support installation via a script tag and via a package manager.
11. Provide integrations for popular frameworks such as React.
12. Allow customers to configure the SDK (endpoints, sampling, debug mode).

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | The SDK must not noticeably slow down page loading or interactions. |
| **Bundle Size** | The SDK should be as small as possible. |
| **Fault Isolation** | Errors inside the SDK must never break the host website. |
| **Reliability** | Events should not be lost due to network failures or page closures. |
| **Privacy** | The SDK must comply with consent requirements and avoid collecting sensitive data. |
| **Compatibility** | The SDK must work across browsers and alongside other scripts and frameworks. |
| **Stability** | SDK updates must not break existing customer integrations. |
| **Observability** | The SDK team should be able to detect SDK problems in production. |

## 5. Constraints and Assumptions

- The SDK is written in TypeScript and runs in the browser.
- The SDK will run on thousands of websites the SDK team does not control.
- Backend services for event collection and flag configuration already exist.
- Host websites may use any framework, or none at all.
- The solution should work on desktop and mobile browsers.
- Assume host pages may have strict security policies and unreliable networks.

## 6. Expected Interview Discussion

1. How would you approach designing this SDK?
2. What additional requirements would you clarify?
3. How would you load the SDK without slowing down the host page?
4. How would you deliver events reliably and efficiently?
5. How would you evaluate feature flags quickly and consistently?
6. How would you prevent flicker when flags affect the UI?
7. How would you ensure the SDK never breaks the host application?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable SDK architecture.
- [ ] Explain the public API, internal modules, and data flow.
- [ ] Discuss distribution, versioning, event delivery, and flag evaluation.
- [ ] Address performance, privacy, fault isolation, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/14-frontend-sdk-platform
npm run storybook   # open http://localhost:6006
```

## Files

```text
14-frontend-sdk-platform/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [13. Micro-Frontend Platform](../13-micro-frontend-platform) · [All problems](../../README.md#curriculum) · [15. High-Traffic E-Commerce](../15-high-traffic-ecommerce) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
