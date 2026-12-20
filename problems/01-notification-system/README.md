# 01. Notification System

> Design a scalable, accessible notification infrastructure for a modern frontend application.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Medium | Senior+ | 45–60 min | Level 1 — Core frontend architecture |

**Core concepts:** Component architecture · portals · queues · timers · accessibility  
**Tags:** `React` · `TypeScript` · `Component Architecture` · `State Management` · `Accessibility`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/01-notification-system)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a reusable notification system for a modern web application.

The application should allow different parts of the product to display contextual notifications to users when certain events occur, such as successful operations, errors, warnings, or general information.

**Examples:**

- A user successfully saves their profile.
- A file upload fails.
- A background process completes.
- A user copies a link to the clipboard.
- A network request fails.

The notification system should provide a consistent experience across the application without requiring individual pages or components to implement their own notification logic.

**Your task:** Your task is to design a notification system that can handle multiple notifications, support different notification types, and provide a reliable user experience.

## 2. Interview Scenario

You are working on a large-scale web application with multiple teams contributing to different product modules.

Currently, each team implements its own notification mechanism. This has resulted in inconsistent UI behavior, duplicated code, different notification styles, and unreliable dismissal behavior.

The engineering team has decided to introduce a centralized, reusable notification system that can be used throughout the application.

You have been asked to design this system.

## 3. Functional Requirements

1. Display notifications with different types:
   - Success
   - Error
   - Warning
   - Information
2. Display multiple notifications simultaneously.
3. Automatically dismiss notifications after a configurable duration.
4. Allow users to manually dismiss notifications.
5. Support persistent notifications that do not disappear automatically.
6. Support notification titles and descriptive messages.
7. Allow notifications to be triggered from different parts of the application.
8. Support optional actions within notifications, such as Retry, Undo, or View Details.
9. Prevent excessive notifications from overwhelming the user.
10. Support consistent notification positioning throughout the application.
11. Handle repeated or duplicate notification events appropriately.
12. Provide a mechanism to clear active notifications.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Reusability** | The notification system should be usable across different application modules. |
| **Scalability** | It should handle multiple notifications without degrading application performance. |
| **Performance** | Notification updates should avoid unnecessary component re-renders. |
| **Accessibility** | Notifications should be accessible to users relying on screen readers and keyboard navigation. |
| **Reliability** | Notification timers and dismissal behavior should work consistently. |
| **Maintainability** | The system should be easy to extend with new notification types and capabilities. |
| **User Experience** | Notifications should be readable, non-intrusive, and consistent. |
| **Compatibility** | The system should work within a modern React application. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- The system must be reusable across multiple pages and modules.
- No backend or database is required for this problem.
- Notifications are managed on the client side.
- The solution should support desktop and mobile screen sizes.
- Assume the application can generate multiple notification events in quick succession.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you handle multiple simultaneous notifications?
4. How would you manage notification lifecycle and dismissal?
5. How would you make the system reusable across the application?
6. How would you handle accessibility?
7. How would you ensure performance when notifications are triggered frequently?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss state and lifecycle management.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/01-notification-system
npm run storybook   # open http://localhost:6006
```

## Files

```text
01-notification-system/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

[All problems](../../README.md#curriculum) · [02. Autocomplete Search](../02-autocomplete-search) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
