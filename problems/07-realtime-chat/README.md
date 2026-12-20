# 07. Real-Time Chat

> Design a real-time browser chat application like Slack, Messenger, or WhatsApp Web with WebSockets, local-first IndexedDB persistence, offline outbox queueing, reverse virtualization, and read receipts.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Senior+ | 45–60 min | Level 2 — Complex interactive applications |

**Core concepts:** WebSockets · message delivery · offline support · synchronization  
**Tags:** `WebSockets` · `Real-Time` · `IndexedDB` · `Optimistic UI` · `Virtualization` · `Offline Queue`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/07-realtime-chat)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build a real-time chat application for the web.

The application should allow users to communicate instantly through direct messages and group conversations, similar to modern messaging and team collaboration tools.

**Examples:**

- A user sends a direct message to a colleague.
- A team discusses a project in a group channel.
- A user sees that someone is typing a reply.
- A user scrolls back through months of message history.
- A user writes messages on a train with an unstable connection.

The chat experience should feel instant, keep messages in the correct order, and never lose a message the user has sent.

**Your task:** Your task is to design a chat system that delivers messages in real time, handles unreliable networks, and provides a smooth user experience.

## 2. Interview Scenario

You are working on a team collaboration product used by thousands of companies.

Users have reported that messages sometimes appear out of order, sent messages disappear when the connection drops, unread counts are often incorrect, and scrolling through long conversations becomes slow.

The engineering team has decided to rebuild the chat experience in the web application.

You have been asked to design this system.

## 3. Functional Requirements

1. Send and receive messages in real time.
2. Support direct messages and group channels.
3. Display a list of conversations with unread message counts.
4. Show messages immediately after the user sends them.
5. Display delivery status for sent messages (sending, sent, failed).
6. Allow users to retry messages that failed to send.
7. Show typing indicators and read receipts.
8. Load older messages when scrolling up through history.
9. Allow users to compose and send messages while offline, delivering them when connectivity returns.
10. Display user online/offline presence.
11. Support editing and deleting messages.
12. Notify users about new messages in other conversations.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Low Latency** | Messages should appear for recipients within a fraction of a second. |
| **Reliability** | Messages must never be lost or duplicated. |
| **Ordering** | Messages should appear in a consistent, correct order for all participants. |
| **Performance** | Long conversations should scroll smoothly. |
| **Resilience** | The application should recover automatically from network interruptions. |
| **Accessibility** | New messages and conversation updates should be accessible to screen reader users. |
| **Scalability** | The client should handle many active conversations efficiently. |
| **Compatibility** | The application should work across modern desktop and mobile browsers. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- A backend service provides real-time messaging and an API for message history.
- Conversations can contain tens of thousands of messages.
- End-to-end encryption and voice/video calls are out of scope for this problem.
- The solution should support desktop and mobile screen sizes.
- Assume users frequently experience unstable or intermittent network connections.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would the client receive messages in real time?
4. How would you make sent messages appear instantly and handle failures?
5. How would you keep messages ordered and avoid duplicates?
6. How would you support offline messaging and reconnection?
7. How would you render very long conversations efficiently?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss real-time communication, local state, and synchronization.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/07-realtime-chat
npm run storybook   # open http://localhost:6006
```

## Files

```text
07-realtime-chat/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [06. Rich Text Editor](../06-rich-text-editor) · [All problems](../../README.md#curriculum) · [08. Kanban Board](../08-kanban-board) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
