# 05. News Feed

> Design a scalable infinite-scroll news feed like Facebook, X, or LinkedIn with cursor pagination, normalized entity caching, optimistic interactions, zero-CLS media, and virtualization.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Medium | Senior+ | 45–60 min | Level 1 — Core frontend architecture |

**Core concepts:** Cursor pagination · caching · optimistic updates · virtualization  
**Tags:** `React` · `TypeScript` · `Infinite Scroll` · `Cursor Pagination` · `Virtualization` · `Optimistic UI`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/05-news-feed)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build the news feed experience for a social web application.

The feed should display a continuous stream of posts from people and pages a user follows, letting them browse content, interact with posts, and share their own updates.

**Examples:**

- A user scrolls through hundreds of posts in a single session.
- A user likes or comments on a post.
- A user publishes a new post with images.
- A user sees a "New posts available" prompt while browsing.
- A user opens a post and returns to the same position in the feed.

The feed should feel fast, smooth, and stable, even during long browsing sessions on mobile devices.

**Your task:** Your task is to design a news feed system that loads content continuously, supports user interactions, and provides a reliable user experience.

## 2. Interview Scenario

You are working on a social platform with millions of daily active users. The feed is the most visited page in the product.

Currently, the feed becomes slow after users scroll for a few minutes, the page jumps while images load, likes take a long time to appear, and users lose their scroll position after opening a post.

The engineering team has decided to rebuild the feed experience from the ground up.

You have been asked to design this system.

## 3. Functional Requirements

1. Display a feed of posts containing text, images, videos, and links.
2. Load more posts automatically as the user scrolls.
3. Allow users to like, unlike, and comment on posts.
4. Reflect user interactions immediately in the interface.
5. Allow users to create new posts with text and media.
6. Notify users when new posts are available without disrupting their current position.
7. Allow users to refresh the feed.
8. Preserve the scroll position when navigating away and returning.
9. Display loading, empty, and error states.
10. Keep post data consistent wherever the same post appears.
11. Avoid displaying duplicate posts as new content arrives.
12. Support different post layouts and types.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | Scrolling should stay smooth during long browsing sessions. |
| **Scalability** | The feed should handle hundreds of loaded posts without slowing down. |
| **Visual Stability** | Content should not shift unexpectedly as media loads. |
| **Responsiveness** | User interactions should feel instant. |
| **Accessibility** | The feed should be usable with a keyboard and screen readers. |
| **Reliability** | Failed interactions should be recoverable without losing user input. |
| **Maintainability** | New post types should be easy to add. |
| **Compatibility** | The feed should work across desktop and mobile browsers. |

## 5. Constraints and Assumptions

- The application is built using React and TypeScript.
- A backend API returns feed posts in pages and supports interactions such as likes and comments.
- New posts can be added to the feed while the user is browsing.
- Many users access the feed on mid-range mobile devices with slow networks.
- The solution should support desktop and mobile screen sizes.
- Assume users may scroll through hundreds of posts in a single session.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you load posts continuously as the user scrolls?
4. How would you keep the feed fast after hundreds of posts are loaded?
5. How would you make likes and new posts feel instant?
6. How would you prevent layout shifts when media loads?
7. How would you handle new posts arriving while the user is reading?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain component responsibilities and data flow.
- [ ] Discuss data fetching, caching, and state management.
- [ ] Address performance, accessibility, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/05-news-feed
npm run storybook   # open http://localhost:6006
```

## Files

```text
05-news-feed/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [04. File Explorer](../04-file-explorer) · [All problems](../../README.md#curriculum) · [06. Rich Text Editor](../06-rich-text-editor) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
