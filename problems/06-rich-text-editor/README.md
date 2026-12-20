# 06. Rich Text Editor

> Design an extensible WYSIWYG rich text editor like Notion, ProseMirror, or Slate with a structured document model, transaction-based state, schema validation, selection handling, and IME support.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Senior+ | 45–60 min | Level 2 — Complex interactive applications |

**Core concepts:** Editor architecture · document model · commands · IME · selection  
**Tags:** `Rich Text Editor` · `Document Model` · `ContentEditable` · `Transactions` · `Plugins` · `Accessibility`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/06-rich-text-editor)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build an extensible rich text (WYSIWYG) editor for a modern web application.

The editor should let users write and format documents visually, with the formatted result appearing exactly as they type, similar to editors found in modern note-taking and documentation tools.

**Examples:**

- A user writes a document with headings, lists, and quotes.
- A user formats text as bold, italic, underlined, or inline code.
- A user inserts links, images, and code blocks.
- A user types `/` to open a menu and insert content blocks.
- A user pastes formatted content copied from another website or document.

The editor should behave predictably across browsers, preserve document structure, and never lose user content.

**Your task:** Your task is to design a rich text editor that supports common formatting features, is extensible by other teams, and provides a reliable user experience.

## 2. Interview Scenario

You are working on a product where users write long-form content: documentation pages, comments, product descriptions, and internal notes.

The current editor relies directly on built-in browser editing behavior. Formatting differs between browsers, pasted content produces messy markup, undo behaves unpredictably, and adding new features (such as mentions or embeds) is very difficult.

The engineering team has decided to build a new editor foundation that is reliable and extensible.

You have been asked to design this system.

## 3. Functional Requirements

1. Support block formatting: paragraphs, headings, bulleted and numbered lists, quotes, and code blocks.
2. Support inline formatting: bold, italic, underline, strikethrough, inline code, and links.
3. Support keyboard shortcuts for common formatting actions.
4. Provide a toolbar that reflects the formatting of the current selection.
5. Support undo and redo.
6. Support pasting content from external sources while keeping only supported formatting.
7. Support inserting media such as images and embeds.
8. Support a command menu for inserting blocks (for example, typing `/`).
9. Support input methods for languages such as Chinese, Japanese, and Korean.
10. Allow other teams to add new features such as mentions, tables, or custom blocks.
11. Save and load documents in a structured format.
12. Support a read-only mode for displaying content.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Reliability** | The editor must never lose or corrupt user content. |
| **Consistency** | Editing behavior should be the same across supported browsers. |
| **Performance** | Typing should remain smooth in long documents. |
| **Extensibility** | New formatting types and features should be addable without modifying the core. |
| **Accessibility** | The editor should be usable with a keyboard and screen readers. |
| **Security** | Pasted or loaded content must not introduce unsafe markup. |
| **Maintainability** | Editor logic should be testable independently from the browser DOM. |
| **Compatibility** | The editor should work within a modern React application. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- Documents are saved to a backend API; the storage format is up to you.
- Documents can be long (tens of thousands of words).
- Real-time multi-user collaboration is out of scope for this problem.
- The editor must work in all modern desktop and mobile browsers.
- Assume users frequently paste content from other applications.

## 6. Expected Interview Discussion

1. How would you approach designing this editor?
2. What additional requirements would you clarify?
3. How would you represent the document internally?
4. How would you handle formatting changes and undo/redo?
5. How would you deal with differences in browser editing behavior?
6. How would you handle pasted content safely?
7. How would you make the editor extensible for other teams?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss document modeling, editing state, and history management.
- [ ] Address performance, accessibility, security, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/06-rich-text-editor
npm run storybook   # open http://localhost:6006
```

## Files

```text
06-rich-text-editor/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [05. News Feed](../05-news-feed) · [All problems](../../README.md#curriculum) · [07. Real-Time Chat](../07-realtime-chat) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
