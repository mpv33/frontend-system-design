import type { ProblemMeta, SeniorityLevel } from '../shared/types'

export interface ProblemTier {
  id: number
  title: string
  audience: string
}

export interface Problem extends ProblemMeta {
  summary: string
  level: SeniorityLevel
  duration: string
  tier: number
  concepts: string[]
}

export const tiers: ProblemTier[] = [
  {
    "id": 1,
    "title": "Core frontend architecture",
    "audience": "Senior · Medium"
  },
  {
    "id": 2,
    "title": "Complex interactive applications",
    "audience": "Senior+ · Hard"
  },
  {
    "id": 3,
    "title": "Advanced frontend architecture",
    "audience": "Lead · Hard"
  },
  {
    "id": 4,
    "title": "Staff-level frontend platform engineering",
    "audience": "Staff · Very Hard"
  }
]

export const problems: Problem[] = [
  {
    "id": 1,
    "slug": "01-notification-system",
    "title": "Notification System",
    "difficulty": "medium",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 1,
    "tags": [
      "React",
      "TypeScript",
      "Component Architecture",
      "State Management",
      "Accessibility"
    ],
    "summary": "Design a scalable, accessible notification infrastructure for a modern frontend application.",
    "concepts": [
      "Component architecture",
      "portals",
      "queues",
      "timers",
      "accessibility"
    ]
  },
  {
    "id": 2,
    "slug": "02-autocomplete-search",
    "title": "Autocomplete Search",
    "difficulty": "medium",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 1,
    "tags": [
      "React",
      "TypeScript",
      "Debouncing",
      "Caching",
      "Race Conditions",
      "Accessibility"
    ],
    "summary": "Design a fast, accessible autocomplete and typeahead search system with debouncing, caching, race-condition handling, and WAI-ARIA combobox support.",
    "concepts": [
      "Debouncing",
      "caching",
      "race conditions",
      "async state",
      "accessibility"
    ]
  },
  {
    "id": 3,
    "slug": "03-data-table-grid",
    "title": "Data Table & Grid",
    "difficulty": "medium",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 1,
    "tags": [
      "React",
      "TypeScript",
      "Virtualization",
      "Performance",
      "State Management",
      "Accessibility"
    ],
    "summary": "Design a high-performance, accessible data table and grid supporting 10,000+ rows, 2D virtualization, sorting, filtering, column resizing, and sticky headers.",
    "concepts": [
      "Virtualization",
      "sorting",
      "filtering",
      "pagination",
      "column resizing"
    ]
  },
  {
    "id": 4,
    "slug": "04-file-explorer",
    "title": "File Explorer",
    "difficulty": "medium",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 1,
    "tags": [
      "React",
      "TypeScript",
      "Tree Data Structures",
      "Virtualization",
      "Drag and Drop",
      "Accessibility"
    ],
    "summary": "Design a virtualized file explorer and nested tree component with normalized state, lazy folder loading, CRUD operations, drag-and-drop, and WAI-ARIA TreeView accessibility.",
    "concepts": [
      "Recursive components",
      "normalized state",
      "lazy loading",
      "drag-and-drop"
    ]
  },
  {
    "id": 5,
    "slug": "05-news-feed",
    "title": "News Feed",
    "difficulty": "medium",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 1,
    "tags": [
      "React",
      "TypeScript",
      "Infinite Scroll",
      "Cursor Pagination",
      "Virtualization",
      "Optimistic UI"
    ],
    "summary": "Design a scalable infinite-scroll news feed like Facebook, X, or LinkedIn with cursor pagination, normalized entity caching, optimistic interactions, zero-CLS media, and virtualization.",
    "concepts": [
      "Cursor pagination",
      "caching",
      "optimistic updates",
      "virtualization"
    ]
  },
  {
    "id": 6,
    "slug": "06-rich-text-editor",
    "title": "Rich Text Editor",
    "difficulty": "hard",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 2,
    "tags": [
      "Rich Text Editor",
      "Document Model",
      "ContentEditable",
      "Transactions",
      "Plugins",
      "Accessibility"
    ],
    "summary": "Design an extensible WYSIWYG rich text editor like Notion, ProseMirror, or Slate with a structured document model, transaction-based state, schema validation, selection handling, and IME support.",
    "concepts": [
      "Editor architecture",
      "document model",
      "commands",
      "IME",
      "selection"
    ]
  },
  {
    "id": 7,
    "slug": "07-realtime-chat",
    "title": "Real-Time Chat",
    "difficulty": "hard",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 2,
    "tags": [
      "WebSockets",
      "Real-Time",
      "IndexedDB",
      "Optimistic UI",
      "Virtualization",
      "Offline Queue"
    ],
    "summary": "Design a real-time browser chat application like Slack, Messenger, or WhatsApp Web with WebSockets, local-first IndexedDB persistence, offline outbox queueing, reverse virtualization, and read receipts.",
    "concepts": [
      "WebSockets",
      "message delivery",
      "offline support",
      "synchronization"
    ]
  },
  {
    "id": 8,
    "slug": "08-kanban-board",
    "title": "Kanban Board",
    "difficulty": "hard",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 2,
    "tags": [
      "Drag and Drop",
      "Fractional Indexing",
      "Optimistic UI",
      "Real-Time Sync",
      "Virtualization",
      "Accessibility"
    ],
    "summary": "Design a multi-column Kanban board like Trello or Jira with 60fps drag-and-drop, fractional indexing, optimistic reordering, keyboard DnD accessibility, and real-time sync.",
    "concepts": [
      "Drag-and-drop",
      "optimistic updates",
      "state normalization",
      "real-time sync"
    ]
  },
  {
    "id": 9,
    "slug": "09-multistep-form-builder",
    "title": "Multi-Step Form Builder",
    "difficulty": "hard",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 2,
    "tags": [
      "Schema-Driven UI",
      "Form State",
      "Validation",
      "Conditional Logic",
      "Draft Persistence",
      "Accessibility"
    ],
    "summary": "Design a schema-driven multi-step form engine and form builder with per-step and async validation, conditional branching, draft persistence, and fine-grained field subscriptions.",
    "concepts": [
      "Schema-driven forms",
      "validation",
      "draft persistence",
      "dynamic fields"
    ]
  },
  {
    "id": 10,
    "slug": "10-collaborative-editor",
    "title": "Collaborative Editor",
    "difficulty": "hard",
    "level": "Senior+",
    "duration": "45–60 min",
    "tier": 2,
    "tags": [
      "CRDT",
      "Operational Transformation",
      "Real-Time Sync",
      "Presence",
      "Offline Support",
      "WebSockets"
    ],
    "summary": "Design a real-time multi-user collaborative document editor like Google Docs or Notion with OT/CRDT conflict resolution, zero-latency local typing, live presence cursors, per-user undo, and offline sync.",
    "concepts": [
      "CRDT",
      "OT",
      "conflict resolution",
      "presence",
      "real-time collaboration"
    ]
  },
  {
    "id": 11,
    "slug": "11-design-system",
    "title": "Design System",
    "difficulty": "hard",
    "level": "Lead+",
    "duration": "45–60 min",
    "tier": 3,
    "tags": [
      "Design System",
      "Design Tokens",
      "Headless Components",
      "Accessibility",
      "Theming",
      "Versioning"
    ],
    "summary": "Design an enterprise design system and component library with multi-tier design tokens, CSS-variable theming, headless accessible primitives, styled components, documentation, and semver governance.",
    "concepts": [
      "Design tokens",
      "theming",
      "headless UI",
      "accessibility",
      "versioning"
    ]
  },
  {
    "id": 12,
    "slug": "12-state-management-library",
    "title": "State Management Library",
    "difficulty": "hard",
    "level": "Lead+",
    "duration": "45–60 min",
    "tier": 3,
    "tags": [
      "State Management",
      "React",
      "TypeScript",
      "useSyncExternalStore",
      "Middleware",
      "Performance"
    ],
    "summary": "Design a global state management library like Zustand, Redux, or Jotai with external stores, selector subscriptions, concurrent rendering safety via useSyncExternalStore, middleware, and SSR isolation.",
    "concepts": [
      "External stores",
      "subscriptions",
      "selectors",
      "concurrency",
      "caching"
    ]
  },
  {
    "id": 13,
    "slug": "13-micro-frontend-platform",
    "title": "Micro-Frontend Platform",
    "difficulty": "hard",
    "level": "Lead+",
    "duration": "45–60 min",
    "tier": 3,
    "tags": [
      "Micro-Frontends",
      "Module Federation",
      "Runtime Composition",
      "Shared Dependencies",
      "Fault Isolation",
      "Platform Architecture"
    ],
    "summary": "Design a micro-frontend platform where independent product teams deploy features at runtime into a shared shell with module federation, shared dependencies, fault isolation, and CSP security.",
    "concepts": [
      "Module Federation",
      "runtime composition",
      "routing",
      "deployment isolation"
    ]
  },
  {
    "id": 14,
    "slug": "14-frontend-sdk-platform",
    "title": "Frontend SDK Platform",
    "difficulty": "hard",
    "level": "Lead+",
    "duration": "45–60 min",
    "tier": 3,
    "tags": [
      "SDK Design",
      "Feature Flags",
      "Analytics",
      "Event Batching",
      "CDN & npm",
      "Privacy"
    ],
    "summary": "Design a lightweight, fault-isolated client-side analytics and feature flag SDK distributed via npm and CDN with reliable event batching, local flag evaluation, privacy controls, and semver lifecycle.",
    "concepts": [
      "SDK architecture",
      "event batching",
      "retries",
      "fault isolation",
      "npm/CDN"
    ]
  },
  {
    "id": 15,
    "slug": "15-high-traffic-ecommerce",
    "title": "High-Traffic E-Commerce",
    "difficulty": "hard",
    "level": "Lead+",
    "duration": "45–60 min",
    "tier": 3,
    "tags": [
      "SSR & ISR",
      "Core Web Vitals",
      "Edge Caching",
      "SEO",
      "Performance",
      "E-Commerce"
    ],
    "summary": "Design a high-traffic e-commerce storefront like Amazon or Shopify with edge-cached SSR/ISR, streaming HTML, live price/inventory islands, instant variant switching, SEO, and top Core Web Vitals.",
    "concepts": [
      "SSR",
      "streaming",
      "hydration",
      "ISR",
      "edge caching",
      "Core Web Vitals"
    ]
  },
  {
    "id": 16,
    "slug": "16-offline-first-app",
    "title": "Offline-First App",
    "difficulty": "very-hard",
    "level": "Staff+",
    "duration": "60 min",
    "tier": 4,
    "tags": [
      "Service Workers",
      "IndexedDB",
      "Local-First",
      "Sync Engine",
      "Conflict Resolution",
      "PWA"
    ],
    "summary": "Design an offline-first web application with service workers, IndexedDB, a local-first repository, a durable outbox sync engine, background sync, and conflict resolution.",
    "concepts": [
      "Service workers",
      "IndexedDB",
      "local-first architecture",
      "background sync"
    ]
  },
  {
    "id": 17,
    "slug": "17-browser-ide",
    "title": "Browser IDE",
    "difficulty": "very-hard",
    "level": "Staff+",
    "duration": "60 min",
    "tier": 4,
    "tags": [
      "Browser IDE",
      "Web Workers",
      "Sandboxing",
      "Virtual File System",
      "In-Browser Bundling",
      "Security"
    ],
    "summary": "Design a browser-based IDE or code playground like CodeSandbox or StackBlitz with a virtual file system, Monaco editor, Web Worker language services, in-browser bundling, and cross-origin sandboxed preview.",
    "concepts": [
      "Web Workers",
      "sandboxing",
      "editor architecture",
      "language services"
    ]
  },
  {
    "id": 18,
    "slug": "18-frontend-observability",
    "title": "Frontend Observability",
    "difficulty": "very-hard",
    "level": "Staff+",
    "duration": "60 min",
    "tier": 4,
    "tags": [
      "Real User Monitoring",
      "Error Tracking",
      "Core Web Vitals",
      "Sampling",
      "Source Maps",
      "Performance Budgets"
    ],
    "summary": "Design a frontend observability platform like Sentry or Datadog RUM with error tracking, Core Web Vitals, real user monitoring, sampling, source map symbolication, and performance budgets.",
    "concepts": [
      "RUM",
      "telemetry",
      "error tracking",
      "profiling",
      "performance budgets"
    ]
  },
  {
    "id": 19,
    "slug": "19-multitenant-platform",
    "title": "Multi-Tenant Platform",
    "difficulty": "very-hard",
    "level": "Staff+",
    "duration": "60 min",
    "tier": 4,
    "tags": [
      "Multi-Tenancy",
      "White-Labeling",
      "RBAC",
      "Configuration-Driven UI",
      "Tenant Isolation",
      "Platform Architecture"
    ],
    "summary": "Design an enterprise multi-tenant frontend platform like Shopify Admin or Salesforce with tenant isolation, white-label theming, configuration-driven UI, RBAC permissions, and tenant routing.",
    "concepts": [
      "Tenant isolation",
      "RBAC",
      "configuration",
      "customization",
      "white-labeling"
    ]
  },
  {
    "id": 20,
    "slug": "20-frontend-delivery-platform",
    "title": "Frontend Delivery Platform",
    "difficulty": "very-hard",
    "level": "Staff+",
    "duration": "60 min",
    "tier": 4,
    "tags": [
      "CDN & Edge",
      "CI/CD",
      "Progressive Delivery",
      "Instant Rollback",
      "Multi-Region",
      "Caching"
    ],
    "summary": "Design a global frontend delivery platform with CDN and edge rendering, CI/CD pipelines, immutable versioned deployments, progressive canary rollouts, instant rollback, and multi-region resilience.",
    "concepts": [
      "Build systems",
      "CI/CD",
      "CDN",
      "edge rendering",
      "caching",
      "security",
      "governance"
    ]
  }
]

export function getProblem(slug: string): Problem {
  const problem = problems.find((p) => p.slug === slug)
  if (!problem) throw new Error(`Unknown problem: ${slug}`)
  return problem
}
