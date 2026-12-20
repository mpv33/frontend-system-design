# 08. Kanban Board

> Design a multi-column Kanban board like Trello or Jira with 60fps drag-and-drop, fractional indexing, optimistic reordering, keyboard DnD accessibility, and real-time sync.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Senior+ | 45–60 min | Level 2 — Complex interactive applications |

**Core concepts:** Drag-and-drop · optimistic updates · state normalization · real-time sync  
**Tags:** `Drag and Drop` · `Fractional Indexing` · `Optimistic UI` · `Real-Time Sync` · `Virtualization` · `Accessibility`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/08-kanban-board)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a Kanban board for a project management web application.

The board should help teams visualize and manage work by organizing tasks as cards across columns that represent stages of a workflow, such as To Do, In Progress, and Done.

**Examples:**

- A developer moves a task from "In Progress" to "Review".
- A product manager reorders cards by priority within a column.
- A team member opens a card to update its description and assignee.
- A team filters the board to show only their own tasks.
- Two teammates rearrange cards on the same board at the same time.

The board should feel smooth and responsive, and everyone viewing it should see a consistent, up-to-date order of tasks.

**Your task:** Your task is to design a Kanban board that supports intuitive task organization, team collaboration, and an accessible user experience.

## 2. Interview Scenario

You are working on a project management product used by engineering, design, and operations teams.

Users have reported that dragging cards feels slow on large boards, cards sometimes jump back to their old position, changes made by teammates appear only after a page refresh, and the board cannot be used without a mouse.

The engineering team has decided to rebuild the board experience.

You have been asked to design this system.

## 3. Functional Requirements

1. Display a board with multiple columns, each containing a list of cards.
2. Move cards within a column to change their order.
3. Move cards between columns.
4. Reorder, add, rename, and delete columns.
5. Create, edit, and delete cards.
6. Open a card to view and edit details (description, assignee, labels, due date).
7. Reflect moves and edits immediately in the interface.
8. Show changes made by other users in real time.
9. Filter and search cards by assignee, label, or text.
10. Allow cards to be moved using only the keyboard.
11. Handle boards with hundreds of cards per column.
12. Restore the correct state if a change fails to save.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | Dragging should feel smooth, even on large boards. |
| **Consistency** | All users should eventually see the same order of cards. |
| **Responsiveness** | User actions should be reflected instantly. |
| **Reliability** | Failed updates should never leave the board in an incorrect state. |
| **Accessibility** | All board actions should be possible with a keyboard and understandable to screen readers. |
| **Scalability** | The board should handle many columns and cards efficiently. |
| **Maintainability** | Board logic should be separated from drag-and-drop interactions. |
| **Compatibility** | The board should work on desktop and touch devices. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- A backend API stores boards, columns, and cards and can broadcast updates to connected users.
- Boards can contain up to 20 columns and several hundred cards per column.
- Multiple users may edit the same board simultaneously.
- The solution should primarily target desktop screens but support touch devices.
- Assume users frequently reorder cards in quick succession.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you represent board data and card ordering?
4. How would you make drag-and-drop smooth on large boards?
5. How would you make moves feel instant while handling failures?
6. How would you handle conflicting changes from multiple users?
7. How would you make drag-and-drop accessible?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss state management, ordering, and real-time synchronization.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/08-kanban-board
npm run storybook   # open http://localhost:6006
```

## Files

```text
08-kanban-board/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [07. Real-Time Chat](../07-realtime-chat) · [All problems](../../README.md#curriculum) · [09. Multi-Step Form Builder](../09-multistep-form-builder) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
