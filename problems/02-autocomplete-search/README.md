# 02. Autocomplete Search

> Design a fast, accessible autocomplete and typeahead search system with debouncing, caching, race-condition handling, and WAI-ARIA combobox support.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Medium | Senior+ | 45–60 min | Level 1 — Core frontend architecture |

**Core concepts:** Debouncing · caching · race conditions · async state · accessibility  
**Tags:** `React` · `TypeScript` · `Debouncing` · `Caching` · `Race Conditions` · `Accessibility`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/02-autocomplete-search)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a reusable autocomplete (typeahead) search component for a modern web application.

As users type into a search input, the application should display a list of relevant suggestions that update in real time, allowing users to quickly find and select what they are looking for.

**Examples:**

- A user searches for products in an e-commerce store.
- A user looks up a teammate by name in a messaging app.
- A user searches for a city while booking a trip.
- A user searches for repositories, files, or commands in a developer tool.
- A user revisits a recent search from an empty search box.

The component should feel instant, return accurate results, and work reliably even on slow or unstable networks.

**Your task:** Your task is to design an autocomplete search system that delivers relevant suggestions quickly, handles rapid typing gracefully, and provides an accessible user experience.

## 2. Interview Scenario

You are working on a large product with search inputs in many places: the global header, filters, user pickers, and settings pages.

Currently, each team builds its own search input. Some fire a network request on every keystroke, some show outdated results when responses arrive out of order, and most cannot be used with a keyboard or screen reader.

The engineering team has decided to build a single, reusable autocomplete component that every team can adopt.

You have been asked to design this system.

## 3. Functional Requirements

1. Display suggestions as the user types into the search input.
2. Fetch suggestions from a remote search API.
3. Highlight the portion of each suggestion that matches the user's query.
4. Allow users to navigate suggestions using the keyboard (Up, Down, Enter, Escape).
5. Allow users to select a suggestion using the mouse or touch.
6. Display loading, empty ("no results"), and error states.
7. Show recent or popular searches when the input is focused but empty.
8. Always display results that correspond to the latest query the user typed.
9. Avoid sending unnecessary requests while the user is typing quickly.
10. Reuse previously fetched results for repeated queries.
11. Support custom rendering of suggestion items (icons, categories, subtitles).
12. Allow users to clear the input and dismiss the suggestion list.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Responsiveness** | Typing must never feel blocked or delayed. |
| **Performance** | Minimize redundant network requests and re-renders. |
| **Correctness** | Out-of-order responses must never overwrite newer results. |
| **Accessibility** | The component must be fully usable with a keyboard and screen readers. |
| **Reusability** | The component should be configurable for different data sources and item layouts. |
| **Reliability** | Gracefully handle slow, failing, or flaky network conditions. |
| **Maintainability** | Keep search logic separated from UI presentation. |
| **Compatibility** | Work across desktop and mobile browsers, including international (IME) input. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- A search API is available and returns up to 10–20 ranked suggestions per query.
- The search API has rate limits and variable latency.
- No changes to the backend search service are required for this problem.
- The solution should support desktop and mobile screen sizes.
- Assume users can type very quickly and edit their queries frequently.

## 6. Expected Interview Discussion

1. How would you approach designing this component?
2. What additional requirements would you clarify?
3. How would you reduce the number of network requests while typing?
4. How would you prevent outdated results from appearing?
5. How and where would you cache results?
6. How would you make the component accessible to keyboard and screen reader users?
7. How would you make the component reusable for different data sources?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss async state, caching, and request lifecycle management.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/02-autocomplete-search
npm run storybook   # open http://localhost:6006
```

## Files

```text
02-autocomplete-search/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [01. Notification System](../01-notification-system) · [All problems](../../README.md#curriculum) · [03. Data Table & Grid](../03-data-table-grid) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
