# 03. Data Table & Grid

> Design a high-performance, accessible data table and grid supporting 10,000+ rows, 2D virtualization, sorting, filtering, column resizing, and sticky headers.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Medium | Senior+ | 45–60 min | Level 1 — Core frontend architecture |

**Core concepts:** Virtualization · sorting · filtering · pagination · column resizing  
**Tags:** `React` · `TypeScript` · `Virtualization` · `Performance` · `State Management` · `Accessibility`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/03-data-table-grid)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a reusable data table (data grid) component for an enterprise web application.

The table should let users view, explore, and act on large sets of structured data, such as records, transactions, or reports, directly in the browser.

**Examples:**

- An admin views a list of 50,000 users.
- A finance team reviews thousands of transactions.
- An operations team monitors orders and their statuses.
- A sales team sorts and filters a list of leads.
- An analyst resizes and hides columns to focus on relevant data.

The table should remain smooth and responsive regardless of how much data it displays.

**Your task:** Your task is to design a data table system that handles large datasets, supports common data exploration features, and provides an accessible user experience.

## 2. Interview Scenario

You are working on an enterprise platform where nearly every page contains a table: users, invoices, orders, audit logs, and reports.

Currently, each team builds its own table. Large tables freeze the browser, sorting and filtering behave inconsistently, and column settings are lost when users navigate away.

The engineering team has decided to build a single, reusable data table component that all teams can adopt.

You have been asked to design this system.

## 3. Functional Requirements

1. Display tabular data with configurable columns.
2. Handle datasets containing tens of thousands of rows and dozens of columns.
3. Sort data by one or more columns (ascending and descending).
4. Filter data by column values and through a global search.
5. Support pagination or continuous scrolling through large datasets.
6. Allow users to resize, reorder, and show or hide columns.
7. Keep the header row (and optionally key columns) visible while scrolling.
8. Support single-row, multi-row, and select-all row selection.
9. Support custom rendering for cells and headers (badges, links, actions).
10. Display loading, empty, and error states.
11. Support both client-side and server-side data operations.
12. Preserve user table preferences (sorting, filters, column layout) across visits.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | Scrolling, sorting, and filtering should remain smooth with large datasets. |
| **Scalability** | Rendering cost should not grow linearly with the total number of rows. |
| **Memory Efficiency** | Memory usage should remain predictable as data grows. |
| **Accessibility** | The table should be navigable with a keyboard and understandable to screen readers. |
| **Reusability** | The component should be usable across many different pages and data types. |
| **Extensibility** | Teams should be able to customize styling and behavior without forking the component. |
| **Maintainability** | Data logic should be separated from presentation. |
| **Compatibility** | The component should work within a modern React application. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- Datasets can contain up to 50,000 rows and 50 columns.
- Some datasets are fully loaded on the client; others must be fetched from the server page by page.
- Rows have a default fixed height, but some cells may contain wrapped content.
- The solution should primarily target desktop screens but remain usable on tablets.
- Assume users frequently change sorting and filters while exploring data.

## 6. Expected Interview Discussion

1. How would you approach designing this component?
2. What additional requirements would you clarify?
3. How would you render tens of thousands of rows without freezing the browser?
4. When would you perform sorting and filtering on the client versus the server?
5. How would you structure table state (sorting, filters, selection, columns)?
6. How would you support keyboard navigation and screen readers?
7. How would you make the component extensible for different teams?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss state management and data-processing strategies.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/03-data-table-grid
npm run storybook   # open http://localhost:6006
```

## Files

```text
03-data-table-grid/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [02. Autocomplete Search](../02-autocomplete-search) · [All problems](../../README.md#curriculum) · [04. File Explorer](../04-file-explorer) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
