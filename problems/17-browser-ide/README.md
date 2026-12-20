# 17. Browser IDE

> Design a browser-based IDE or code playground like CodeSandbox or StackBlitz with a virtual file system, Monaco editor, Web Worker language services, in-browser bundling, and cross-origin sandboxed preview.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Very Hard | Staff+ | 60 min | Level 4 — Staff-level frontend platform engineering |

**Core concepts:** Web Workers · sandboxing · editor architecture · language services  
**Tags:** `Browser IDE` · `Web Workers` · `Sandboxing` · `Virtual File System` · `In-Browser Bundling` · `Security`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/17-browser-ide)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a browser-based IDE (code playground).

The IDE should let users write, run, and preview web projects entirely in the browser, without installing any tools on their computer, similar to modern online code editors.

**Examples:**

- A developer creates a React project with multiple files and folders.
- A user gets autocomplete suggestions and error highlighting while typing.
- A user installs an npm package and uses it immediately.
- A user sees a live preview update as soon as they change the code.
- A user shares a link to their project with a colleague.

The IDE should feel as responsive as a desktop editor, and user code must run safely without affecting the IDE or the user's browser.

**Your task:** Your task is to design a browser IDE that delivers a fast editing experience, live previews, and safe execution of untrusted code.

## 2. Interview Scenario

You are working at a developer tools company that wants to launch an online coding environment for learning, prototyping, and sharing code.

An early prototype freezes when projects grow beyond a few files, autocomplete makes typing laggy, an infinite loop in user code crashes the entire tab, and a security review found that user code could access the IDE's session data.

The company has decided to build a production-ready browser IDE.

You have been asked to design this system.

## 3. Functional Requirements

1. Create, open, rename, and delete files and folders within a project.
2. Edit code with syntax highlighting for common web languages.
3. Provide autocomplete, error highlighting, and go-to-definition.
4. Install and use third-party npm packages.
5. Build and run the project directly in the browser.
6. Display a live preview that updates as code changes.
7. Show console output and runtime errors from the preview.
8. Prevent user code from accessing the IDE, its data, or other users' data.
9. Recover gracefully from user code that crashes or runs indefinitely.
10. Save projects automatically and restore them later.
11. Share projects via a link and allow others to fork them.
12. Support multiple open files with tabs and a search across the project.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Responsiveness** | Typing and editing must remain smooth, even during heavy background work. |
| **Performance** | The IDE should load quickly and preview changes within a fraction of a second. |
| **Security** | User code must be fully isolated from the IDE and from other users. |
| **Resilience** | Failures in user code must never crash the IDE. |
| **Scalability** | The IDE should handle projects with hundreds of files and many dependencies. |
| **Reliability** | User work must never be lost. |
| **Accessibility** | The editor and IDE interface should be accessible with a keyboard and screen readers. |
| **Compatibility** | The IDE should work across modern desktop browsers. |

## 5. Constraints and Assumptions

- The IDE interface is built using React and TypeScript.
- The primary focus is front-end projects (JavaScript, TypeScript, React).
- A backend is available for storing projects and serving package files, but code should run in the browser where possible.
- User code is untrusted and potentially malicious.
- The solution primarily targets desktop browsers.
- Assume projects can contain hundreds of files and large dependency trees.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you represent and store project files in the browser?
4. How would you keep the editor responsive during heavy work like type checking and building?
5. How would you build and run projects in the browser?
6. How would you safely execute untrusted user code?
7. How would you handle npm dependencies?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities, execution boundaries, and data flow.
- [ ] Discuss file management, background processing, building, and sandboxing strategies.
- [ ] Address performance, security, resilience, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/17-browser-ide
npm run storybook   # open http://localhost:6006
```

## Files

```text
17-browser-ide/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [16. Offline-First App](../16-offline-first-app) · [All problems](../../README.md#curriculum) · [18. Frontend Observability](../18-frontend-observability) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
