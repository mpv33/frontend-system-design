# 11. Design System

> Design an enterprise design system and component library with multi-tier design tokens, CSS-variable theming, headless accessible primitives, styled components, documentation, and semver governance.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Lead+ | 45–60 min | Level 3 — Advanced frontend architecture |

**Core concepts:** Design tokens · theming · headless UI · accessibility · versioning  
**Tags:** `Design System` · `Design Tokens` · `Headless Components` · `Accessibility` · `Theming` · `Versioning`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/11-design-system)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build an enterprise design system and component library used across multiple web applications.

The design system should give every product team a shared set of visual standards and ready-to-use UI components, so that all products look and behave consistently while teams can still build quickly.

**Examples:**

- A team builds a new settings page using shared buttons, inputs, and dialogs.
- The company introduces a dark mode across all products.
- A newly acquired brand needs its own colors and typography.
- An accessibility audit requires fixing focus behavior in every dialog.
- A team upgrades to a new version of the component library.

The design system should be consistent, accessible, easy to adopt, and safe to upgrade.

**Your task:** Your task is to design a design system that scales across many teams and products while staying flexible, accessible, and maintainable.

## 2. Interview Scenario

You are working at a company with 30+ product teams building several web applications.

Each team currently builds its own buttons, modals, and form controls. Products look inconsistent, accessibility issues are repeated everywhere, rebranding takes months, and teams avoid upgrading shared components because updates frequently break their pages.

Leadership has decided to invest in a company-wide design system.

You have been asked to design this system.

## 3. Functional Requirements

1. Define shared visual foundations: colors, typography, spacing, radius, shadows, and motion.
2. Provide a library of reusable components (buttons, inputs, selects, dialogs, menus, tabs, tooltips, tables).
3. Support multiple themes, including light, dark, and high-contrast.
4. Support multiple brands with different visual identities.
5. Allow teams to customize component appearance within defined limits.
6. Allow teams to build custom components using the system's behavior and accessibility foundations.
7. Provide documentation with live examples and usage guidelines.
8. Support component variants and sizes.
9. Support right-to-left (RTL) languages.
10. Publish new versions of the library that teams can adopt independently.
11. Communicate breaking changes and help teams migrate.
12. Keep design files and code components in sync.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Consistency** | Products using the system should look and behave consistently. |
| **Accessibility** | All components should meet accessibility standards by default. |
| **Performance** | Using the library should not significantly increase application bundle size. |
| **Flexibility** | Teams should be able to meet product-specific needs without forking components. |
| **Stability** | Upgrades should be predictable and should not unexpectedly break products. |
| **Scalability** | The system should support many teams, apps, and brands. |
| **Adoptability** | The system should be easy to learn and integrate. |
| **Compatibility** | Components should work with server-rendered and client-rendered React applications. |

## 5. Constraints and Assumptions

- Applications are built using React and TypeScript.
- 30+ teams across several applications will consume the library.
- Applications use different build tools and release on different schedules.
- A dedicated design team maintains the visual design language.
- The solution should support desktop and mobile screen sizes.
- Assume teams cannot all upgrade to a new version at the same time.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you structure visual foundations to support themes and brands?
4. How would you balance consistency with flexibility for product teams?
5. How would you ensure components are accessible by default?
6. How would you keep the library's impact on bundle size small?
7. How would you handle versioning, breaking changes, and adoption?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain layers, component responsibilities, and data flow.
- [ ] Discuss theming, distribution, versioning, and governance.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/11-design-system
npm run storybook   # open http://localhost:6006
```

## Files

```text
11-design-system/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [10. Collaborative Editor](../10-collaborative-editor) · [All problems](../../README.md#curriculum) · [12. State Management Library](../12-state-management-library) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
