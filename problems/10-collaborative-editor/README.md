# 10. Collaborative Editor

> Design a real-time multi-user collaborative document editor like Google Docs or Notion with OT/CRDT conflict resolution, zero-latency local typing, live presence cursors, per-user undo, and offline sync.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Senior+ | 45–60 min | Level 2 — Complex interactive applications |

**Core concepts:** CRDT · OT · conflict resolution · presence · real-time collaboration  
**Tags:** `CRDT` · `Operational Transformation` · `Real-Time Sync` · `Presence` · `Offline Support` · `WebSockets`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/10-collaborative-editor)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a real-time collaborative document editor for the web.

The editor should allow multiple people to edit the same document at the same time, seeing each other's changes as they happen, similar to modern online document tools.

**Examples:**

- A team writes a project proposal together.
- Two people edit the same paragraph at the same time.
- A user sees where their teammates' cursors are in the document.
- A user undoes their own change without undoing someone else's.
- A user keeps editing on a flight and their changes merge when they reconnect.

Every collaborator should end up seeing exactly the same document, and nobody's work should be lost.

**Your task:** Your task is to design a collaborative editor that supports simultaneous editing, real-time presence, and a reliable user experience.

## 2. Interview Scenario

You are working on a documentation product. Today, only one person can edit a document at a time; everyone else sees a "locked" message.

Customers want to collaborate in real time. An earlier prototype that simply sent whole documents back and forth caused users to overwrite each other's changes and lose work.

The engineering team has decided to build true real-time collaboration into the editor.

You have been asked to design this system.

## 3. Functional Requirements

1. Allow multiple users to edit the same document simultaneously.
2. Show other users' changes in real time.
3. Apply the user's own typing instantly, without waiting for the server.
4. Automatically resolve conflicting edits so that all users converge to the same document.
5. Display collaborators' cursors and selections with their names.
6. Show a list of users currently viewing the document.
7. Support undo and redo that affect only the current user's changes.
8. Allow users to continue editing while offline and merge changes when they reconnect.
9. Indicate the connection and sync status to the user.
10. Persist the document so it can be reopened later.
11. Support viewing the document's version history.
12. Support basic rich text formatting while collaborating.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Consistency** | All collaborators must eventually see an identical document. |
| **Low Latency** | Local typing should feel instant; remote changes should appear quickly. |
| **Reliability** | No edit should ever be lost, including during disconnections. |
| **Scalability** | Support dozens of simultaneous editors on a single document. |
| **Performance** | Large documents with long edit histories should remain responsive. |
| **Accessibility** | Collaboration features should be accessible to screen reader users. |
| **Security** | Only authorized users should be able to view or edit a document. |
| **Compatibility** | The editor should work across modern desktop browsers. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- A backend service can relay messages between connected users and store documents.
- Up to 50 users may edit the same document concurrently.
- Users may go offline for extended periods and make many changes.
- The solution should primarily target desktop browsers.
- Assume network latency between users can vary significantly.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you ensure all users end up with the same document?
4. How would you make local typing instant while staying in sync?
5. How would you implement live cursors and presence?
6. How would you handle per-user undo in a shared document?
7. How would you support offline editing and reconnection?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss conflict resolution, synchronization, and presence strategies.
- [ ] Address performance, accessibility, security, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/10-collaborative-editor
npm run storybook   # open http://localhost:6006
```

## Files

```text
10-collaborative-editor/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [09. Multi-Step Form Builder](../09-multistep-form-builder) · [All problems](../../README.md#curriculum) · [11. Design System](../11-design-system) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
