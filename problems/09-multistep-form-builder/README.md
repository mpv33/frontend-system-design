# 09. Multi-Step Form Builder

> Design a schema-driven multi-step form engine and form builder with per-step and async validation, conditional branching, draft persistence, and fine-grained field subscriptions.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Senior+ | 45–60 min | Level 2 — Complex interactive applications |

**Core concepts:** Schema-driven forms · validation · draft persistence · dynamic fields  
**Tags:** `Schema-Driven UI` · `Form State` · `Validation` · `Conditional Logic` · `Draft Persistence` · `Accessibility`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/09-multistep-form-builder)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a multi-step form system for a modern web application.

The system should allow teams to create long, complex forms that are split into multiple steps, where the questions shown can change based on the user's previous answers.

**Examples:**

- A user completes a multi-step checkout process.
- A customer applies for an insurance policy.
- A user files a tax return over several sessions.
- A new employee completes an onboarding questionnaire.
- A product team creates a new survey without writing code.

The form experience should be fast, guide users clearly through each step, and never lose the information they have already entered.

**Your task:** Your task is to design a multi-step form system that supports dynamic questions, validation, saved progress, and an accessible user experience.

## 2. Interview Scenario

You are working on a platform where many teams build forms: onboarding flows, applications, surveys, and checkout processes.

Currently, every form is hand-coded. Building a new form takes weeks, validation rules are duplicated and inconsistent, users lose their progress when they refresh the page, and large forms become slow to type into.

The engineering team has decided to build a reusable form system that allows forms to be defined through configuration instead of custom code.

You have been asked to design this system.

## 3. Functional Requirements

1. Render forms from a configuration that defines steps, fields, and rules.
2. Support common field types: text, number, date, select, checkbox, radio, file upload, and repeatable groups.
3. Split forms into multiple steps with forward and backward navigation.
4. Show or hide fields and steps based on previous answers.
5. Validate fields as the user fills them in, and validate each step before moving forward.
6. Support validations that require a server check (for example, "username already taken").
7. Display clear, field-level error messages.
8. Save progress automatically and allow users to resume later, even after closing the browser.
9. Display a progress indicator showing the current step.
10. Show a review step summarizing answers before submission.
11. Submit the completed form and handle submission errors.
12. Allow non-developers to create and modify forms through a visual builder.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | Typing should remain fast, even in forms with hundreds of fields. |
| **Reliability** | User input must never be lost due to refreshes or failures. |
| **Accessibility** | Forms should be fully usable with a keyboard and screen readers. |
| **Extensibility** | Teams should be able to add new field types and validation rules. |
| **Consistency** | Validation behavior should be the same across all forms. |
| **Maintainability** | Form definitions should be versionable and easy to update. |
| **Security** | Sensitive data should be handled carefully when saving progress. |
| **Compatibility** | Forms should work across desktop and mobile browsers. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- Form configurations are stored and served by a backend API.
- Forms can contain up to 200 fields across 10 or more steps.
- Some fields depend on the values of other fields.
- The solution should support desktop and mobile screen sizes.
- Assume form configurations may change while some users have unfinished drafts.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you represent form configuration and conditional logic?
4. How would you manage form state across steps?
5. How would you handle synchronous and server-side validation?
6. How would you save and restore drafts?
7. How would you keep large forms fast to type into?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss form state, validation, and persistence strategies.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/09-multistep-form-builder
npm run storybook   # open http://localhost:6006
```

## Files

```text
09-multistep-form-builder/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [08. Kanban Board](../08-kanban-board) · [All problems](../../README.md#curriculum) · [10. Collaborative Editor](../10-collaborative-editor) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
