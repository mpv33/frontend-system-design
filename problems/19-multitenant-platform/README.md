# 19. Multi-Tenant Platform

> Design an enterprise multi-tenant frontend platform like Shopify Admin or Salesforce with tenant isolation, white-label theming, configuration-driven UI, RBAC permissions, and tenant routing.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Very Hard | Staff+ | 60 min | Level 4 — Staff-level frontend platform engineering |

**Core concepts:** Tenant isolation · RBAC · configuration · customization · white-labeling  
**Tags:** `Multi-Tenancy` · `White-Labeling` · `RBAC` · `Configuration-Driven UI` · `Tenant Isolation` · `Platform Architecture`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/19-multitenant-platform)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a multi-tenant frontend platform for an enterprise software product.

A single frontend application should serve thousands of customer organizations (tenants). Each tenant gets its own branding, features, permissions, and settings, while all tenants share the same codebase.

**Examples:**

- A customer accesses the product through their own custom domain.
- A customer applies its company logo, colors, and fonts.
- A premium customer has access to features that basic customers do not.
- An administrator can manage users, while a viewer can only read data.
- A customer adds custom fields to its records.

Every tenant should feel like the product was built for them, and no tenant should ever see another tenant's data or branding.

**Your task:** Your task is to design a multi-tenant platform that supports per-tenant customization and permissions while guaranteeing strict tenant isolation.

## 2. Interview Scenario

You are working at a fast-growing enterprise software company serving 5,000+ business customers.

Currently, large customers receive custom forks of the frontend for their branding and special features. Maintaining these forks has become very expensive, releases are delayed, and a recent caching bug briefly showed one customer's logo to another customer.

The company has decided to build a single multi-tenant frontend platform.

You have been asked to design this system.

## 3. Functional Requirements

1. Identify the current tenant from its subdomain or custom domain.
2. Load tenant-specific configuration when the application starts.
3. Apply tenant branding: logo, colors, fonts, and favicon.
4. Enable or disable features and modules per tenant based on their plan.
5. Show or hide UI and actions based on user roles and permissions.
6. Support tenant-specific settings such as language, timezone, and currency.
7. Support tenant-defined custom fields in forms and tables.
8. Allow tenant administrators to update branding and settings.
9. Allow internal support staff to view the application as a specific tenant, safely.
10. Allow users who belong to multiple tenants to switch between them.
11. Roll out new features gradually to selected tenants.
12. Prevent any data, configuration, or cached content from being shared across tenants.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Isolation** | Tenant data and configuration must never leak to another tenant. |
| **Performance** | Tenant customization must not slow down the application or cause visual flashes. |
| **Scalability** | The platform must support thousands of tenants without per-tenant code changes. |
| **Security** | Permissions must be enforced consistently and safely. |
| **Maintainability** | All tenants must run on a single shared codebase. |
| **Flexibility** | Tenants should be able to customize their experience within defined limits. |
| **Reliability** | A misconfigured tenant should not affect other tenants. |
| **Accessibility** | Tenant branding must not compromise accessibility (for example, color contrast). |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript with server-side rendering.
- The platform serves 5,000+ tenants with very different sizes and needs.
- Backend services provide tenant configuration, permissions, and data.
- Some tenants use custom domains; others use subdomains.
- The solution should support desktop and mobile screen sizes.
- Assume tenant configuration can change at any time without a new deployment.

## 6. Expected Interview Discussion

1. How would you approach designing this platform?
2. What additional requirements would you clarify?
3. How would the application identify and load the correct tenant?
4. How would you apply tenant branding without visual flashes?
5. How would you implement feature gating and role-based permissions in the UI?
6. How would you guarantee tenant isolation, including caching?
7. How would you support tenant-specific customizations without code forks?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable platform architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss tenant resolution, configuration, permissions, and customization strategies.
- [ ] Address performance, isolation, security, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/19-multitenant-platform
npm run storybook   # open http://localhost:6006
```

## Files

```text
19-multitenant-platform/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [18. Frontend Observability](../18-frontend-observability) · [All problems](../../README.md#curriculum) · [20. Frontend Delivery Platform](../20-frontend-delivery-platform) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
