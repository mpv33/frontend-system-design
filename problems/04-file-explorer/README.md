# 04. File Explorer

> Design a virtualized file explorer and nested tree component with normalized state, lazy folder loading, CRUD operations, drag-and-drop, and WAI-ARIA TreeView accessibility.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Medium | Senior+ | 45–60 min | Level 1 — Core frontend architecture |

**Core concepts:** Recursive components · normalized state · lazy loading · drag-and-drop  
**Tags:** `React` · `TypeScript` · `Tree Data Structures` · `Virtualization` · `Drag and Drop` · `Accessibility`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/04-file-explorer)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a reusable file explorer (nested tree) component for a modern web application.

The component should display hierarchical data as an expandable tree, allowing users to browse, organize, and manage nested items of any depth.

**Examples:**

- A developer browses project files in an online code editor.
- A user organizes documents into folders in a cloud storage app.
- A user reads and replies to threaded comments.
- An admin manages a nested category or organization hierarchy.
- A user moves a file from one folder to another.

The component should remain fast and easy to use, even when the hierarchy contains thousands of items.

**Your task:** Your task is to design a file explorer system that supports deep hierarchies, common file operations, and an accessible user experience.

## 2. Interview Scenario

You are working on a product that displays hierarchical data in several places: a project file sidebar, a document library, and nested comment threads.

Currently, each feature implements its own tree. Large folders freeze the page, moving items sometimes corrupts the hierarchy, and the trees are not usable with a keyboard.

The engineering team has decided to build a single, reusable tree component that can power all of these experiences.

You have been asked to design this system.

## 3. Functional Requirements

1. Display nested folders and files with unlimited depth.
2. Expand and collapse folders.
3. Load folder contents on demand when a folder is opened for the first time.
4. Create new files and folders.
5. Rename files and folders inline.
6. Delete files and folders, including non-empty folders.
7. Move items by dragging and dropping them into other folders.
8. Select single or multiple items.
9. Navigate the entire tree using only the keyboard.
10. Display icons and metadata based on item type.
11. Display loading and error states for folders that are being fetched.
12. Preserve expanded and selected state when the tree updates.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | The tree should remain responsive with tens of thousands of items. |
| **Scalability** | Expanding a large folder should not freeze the page. |
| **Data Integrity** | Operations such as move, rename, and delete must keep the hierarchy consistent. |
| **Accessibility** | The tree should be fully usable with a keyboard and screen readers. |
| **Reusability** | The component should support different kinds of hierarchical data. |
| **Reliability** | Failed operations should not leave the tree in an inconsistent state. |
| **Maintainability** | Tree data logic should be separated from rendering. |
| **Compatibility** | The component should work within a modern React application. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- Folder contents are fetched from a backend API one level at a time.
- The tree can contain tens of thousands of items in total.
- Item names must be unique within the same folder.
- The solution should primarily target desktop screens but remain usable on touch devices.
- Assume multiple operations (create, rename, move) can be performed in quick succession.

## 6. Expected Interview Discussion

1. How would you approach designing this component?
2. What additional requirements would you clarify?
3. How would you represent hierarchical data in the client?
4. How would you handle lazy loading of folder contents?
5. How would you implement move, rename, and delete safely?
6. How would you keep the tree fast with a very large number of items?
7. How would you support keyboard navigation and screen readers?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss state modeling and operation lifecycle management.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/04-file-explorer
npm run storybook   # open http://localhost:6006
```

## Files

```text
04-file-explorer/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [03. Data Table & Grid](../03-data-table-grid) · [All problems](../../README.md#curriculum) · [05. News Feed](../05-news-feed) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
