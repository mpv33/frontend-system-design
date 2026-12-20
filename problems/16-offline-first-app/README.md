# 16. Offline-First App

> Design an offline-first web application with service workers, IndexedDB, a local-first repository, a durable outbox sync engine, background sync, and conflict resolution.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Very Hard | Staff+ | 60 min | Level 4 — Staff-level frontend platform engineering |

**Core concepts:** Service workers · IndexedDB · local-first architecture · background sync  
**Tags:** `Service Workers` · `IndexedDB` · `Local-First` · `Sync Engine` · `Conflict Resolution` · `PWA`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/16-offline-first-app)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build an offline-first web application.

The application should work fully without an internet connection, allowing users to open it, view their data, and make changes, and then synchronize everything automatically when the connection returns.

**Examples:**

- A field technician records inspection reports at a remote site with no signal.
- A salesperson updates customer notes on a flight.
- A user edits the same record on a laptop and a phone while both are offline.
- A user's connection drops repeatedly while saving changes.
- A new version of the app is released while a user has unsynced changes.

The application should feel fast at all times, and users should never lose work, regardless of network conditions.

**Your task:** Your task is to design an offline-first application that works reliably without connectivity and keeps data synchronized correctly across devices.

## 2. Interview Scenario

You are working on a field-service product used by technicians who frequently work in basements, rural areas, and other places with poor connectivity.

The current web app shows errors or a blank screen when offline. Technicians write notes on paper and re-enter them later, changes are sometimes lost or duplicated when the network is unstable, and data edited on two devices often overwrites itself.

The company has decided to rebuild the application with an offline-first approach.

You have been asked to design this system.

## 3. Functional Requirements

1. Open and load the application without an internet connection.
2. View previously loaded data while offline.
3. Create, edit, and delete records while offline.
4. Automatically synchronize changes when connectivity returns.
5. Receive and apply changes made on other devices or by other users.
6. Detect and resolve conflicting changes to the same record.
7. Show the user the sync status of their data (synced, pending, failed).
8. Retry failed synchronization without creating duplicate records.
9. Support attachments such as photos captured while offline.
10. Allow the user to see and resolve conflicts that cannot be resolved automatically.
11. Update the application to new versions without losing unsynced changes.
12. Clear local data securely when the user logs out.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Reliability** | User changes must never be lost. |
| **Correctness** | Synchronization must not create duplicate or corrupted data. |
| **Performance** | The application should feel instant, whether online or offline. |
| **Consistency** | All devices should eventually reflect the same data. |
| **Resilience** | The application should handle unstable and intermittent connections gracefully. |
| **Security** | Locally stored data must be protected, especially on shared devices. |
| **Storage Efficiency** | The application should manage browser storage limits responsibly. |
| **Compatibility** | The application should work across modern mobile and desktop browsers. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- A backend API stores the authoritative data and can return changes since a given point.
- Users may stay offline for several days and make hundreds of changes.
- The same user may use multiple devices.
- Browser storage is limited and may be cleared by the browser under storage pressure.
- Assume the data schema will evolve over time through application updates.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would the application load and run without a network?
4. Where and how would you store data on the device?
5. How would you queue and synchronize offline changes reliably?
6. How would you detect and resolve conflicts?
7. How would you handle application and data schema upgrades?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss local storage, synchronization, and conflict resolution strategies.
- [ ] Address performance, reliability, security, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/16-offline-first-app
npm run storybook   # open http://localhost:6006
```

## Files

```text
16-offline-first-app/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [15. High-Traffic E-Commerce](../15-high-traffic-ecommerce) · [All problems](../../README.md#curriculum) · [17. Browser IDE](../17-browser-ide) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
