# 15. High-Traffic E-Commerce

> Design a high-traffic e-commerce storefront like Amazon or Shopify with edge-cached SSR/ISR, streaming HTML, live price/inventory islands, instant variant switching, SEO, and top Core Web Vitals.

| Difficulty | Level | Duration | Track |
| --- | --- | --- | --- |
| Hard | Lead+ | 45–60 min | Level 3 — Advanced frontend architecture |

**Core concepts:** SSR · streaming · hydration · ISR · edge caching · Core Web Vitals  
**Tags:** `SSR & ISR` · `Core Web Vitals` · `Edge Caching` · `SEO` · `Performance` · `E-Commerce`

**▶ [Open the live problem page](https://frontend-system-design-lovat.vercel.app/15-high-traffic-ecommerce)** · [Storybook](https://frontend-system-design-lovat.vercel.app/storybook/)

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

**Brief:** Design and build the frontend for a high-traffic e-commerce storefront.

The storefront should let shoppers discover products, view product details, and complete purchases, while serving millions of visitors, including large traffic spikes during sales events.

**Examples:**

- A shopper browses a category page and filters products by price and brand.
- A shopper opens a product page and switches between sizes and colors.
- A shopper adds items to the cart and proceeds to checkout.
- A product page appears near the top of search engine results.
- Millions of shoppers visit the site at the same moment a flash sale begins.

The storefront must load quickly on mobile devices, rank well in search engines, and always show accurate prices and stock availability.

**Your task:** Your task is to design an e-commerce frontend that delivers excellent performance, discoverability, and reliability at scale.

## 2. Interview Scenario

You are working at a large online retailer whose storefront serves millions of shoppers daily.

The current site loads slowly on mobile devices, product pages rank poorly in search results, the site struggled during the last major sale, and shoppers sometimes see incorrect prices or add out-of-stock items to their cart.

The company has decided to rebuild the storefront frontend.

You have been asked to design this system.

## 3. Functional Requirements

1. Display product listing pages with filtering, sorting, and pagination.
2. Display product detail pages with images, descriptions, reviews, and recommendations.
3. Allow shoppers to switch product options (size, color) instantly.
4. Display accurate, up-to-date prices and stock availability.
5. Allow shoppers to add, update, and remove items in their cart.
6. Keep the cart consistent across tabs and devices for signed-in users.
7. Support a guided checkout flow.
8. Show personalized content such as recommendations and recently viewed items.
9. Make product and category pages discoverable by search engines and shareable on social media.
10. Support product search with suggestions.
11. Support multiple regions, currencies, and languages.
12. Continue working during extreme traffic spikes, such as flash sales.

## 4. Non-Functional Requirements

| Quality | Requirement |
| --- | --- |
| **Performance** | Pages should load quickly and respond immediately to interactions, especially on mobile devices. |
| **Visual Stability** | Page content should not shift unexpectedly while loading. |
| **Scalability** | The storefront must handle traffic spikes of 10–50x normal levels. |
| **SEO** | Product and category pages must be fully indexable by search engines. |
| **Accuracy** | Prices, stock, and cart totals must be correct. |
| **Availability** | The storefront should remain available even when some backend services fail. |
| **Accessibility** | The storefront should be accessible to all shoppers. |
| **Security** | Checkout and customer data must be protected. |

## 5. Constraints and Assumptions

- The storefront is built using React and TypeScript with a modern server-rendering framework.
- Backend services for catalog, pricing, inventory, cart, and checkout already exist.
- The catalog contains millions of products.
- Most shoppers use mid-range mobile devices on variable network connections.
- Prices and stock can change frequently, especially during sales.
- Assume a significant portion of traffic comes from search engines and shared links.

## 6. Expected Interview Discussion

1. How would you approach designing this system?
2. What additional requirements would you clarify?
3. How would you decide how and where each page is rendered?
4. How would you make pages load fast while keeping prices and stock accurate?
5. How would you prepare the storefront for flash-sale traffic?
6. How would you ensure good search engine visibility?
7. How would you manage cart state reliably?
8. What edge cases would you consider?

## 7. Expected Deliverables

- [ ] Clarify ambiguous requirements.
- [ ] Define functional and non-functional requirements.
- [ ] Design a scalable frontend architecture.
- [ ] Explain page composition, component responsibilities, and data flow.
- [ ] Discuss rendering, caching, and data freshness strategies.
- [ ] Address performance, SEO, accessibility, reliability, and edge cases.
- [ ] Justify architectural decisions and trade-offs.

---

## Solution

> **Coming soon.** A complete solution and a working, interactive prototype will be added to this folder.

## Run Locally

From the repository root:

```bash
npm install
npm run dev         # open http://localhost:5173/15-high-traffic-ecommerce
npm run storybook   # open http://localhost:6006
```

## Files

```text
15-high-traffic-ecommerce/
├── README.md               # Problem details and requirements (this file)
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the app
    └── App.stories.tsx     # Storybook story
```

---

← [14. Frontend SDK Platform](../14-frontend-sdk-platform) · [All problems](../../README.md#curriculum) · [16. Offline-First App](../16-offline-first-app) →

<sub>Part of the [InterviewPro.info](https://interviewpro.info) A2Z Frontend — Frontend System Design module.</sub>
