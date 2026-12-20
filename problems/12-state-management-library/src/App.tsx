import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('12-state-management-library')

const content = {
  "brief": "Design and build a global state management library for React applications.",
  "description": [
    "The library should let different parts of an application share and update state, such as the current user, shopping cart, preferences, or UI settings, without passing data manually through many layers of components."
  ],
  "examples": [
    "A header displays the number of items in the shopping cart.",
    "A settings page updates a theme preference used across the app.",
    "A component updates only when the specific data it uses changes.",
    "A non-React module (such as an API client) reads and updates shared state.",
    "User preferences are saved and restored across page reloads."
  ],
  "details": [
    "The library should be simple to use, fast, predictable, and safe to use with modern React features."
  ],
  "task": "Your task is to design a state management library that is efficient, extensible, and reliable for large applications.",
  "scenario": [
    "You are working on a large React application maintained by several teams.",
    "Shared state is currently handled through deeply nested context providers. Small updates re-render large parts of the page, logic is duplicated across features, state is difficult to debug, and server-rendered pages occasionally show data belonging to another user.",
    "The platform team has decided to build an internal state management library to be used across the application.",
    "You have been asked to design this library."
  ],
  "functionalRequirements": [
    {
      "text": "Create stores that hold application state and the actions that update it."
    },
    {
      "text": "Allow components to read state from a store."
    },
    {
      "text": "Allow components to subscribe to only the specific part of state they use."
    },
    {
      "text": "Re-render components only when the state they depend on changes."
    },
    {
      "text": "Allow state to be read and updated outside React components."
    },
    {
      "text": "Support derived (computed) values."
    },
    {
      "text": "Support asynchronous actions such as data fetching."
    },
    {
      "text": "Support extensions (middleware or plugins) for logging, persistence, and debugging tools."
    },
    {
      "text": "Allow state to be persisted and restored across reloads."
    },
    {
      "text": "Support server-side rendering without sharing state between users."
    },
    {
      "text": "Provide strong TypeScript type inference."
    },
    {
      "text": "Allow stores to be reset, for example during logout or testing."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "Updates should trigger the minimum number of re-renders."
    },
    {
      "name": "Correctness",
      "description": "All components should see a consistent state, including during concurrent rendering."
    },
    {
      "name": "Simplicity",
      "description": "The API should be small and easy to learn."
    },
    {
      "name": "Bundle Size",
      "description": "The library should be lightweight."
    },
    {
      "name": "Extensibility",
      "description": "New capabilities should be addable without changing the core."
    },
    {
      "name": "Debuggability",
      "description": "State changes should be easy to trace and inspect."
    },
    {
      "name": "Safety",
      "description": "State must never leak between requests or users during server rendering."
    },
    {
      "name": "Compatibility",
      "description": "The library should work with current and future React versions."
    }
  ],
  "constraints": [
    "The library is built using TypeScript and targets React applications.",
    "The application uses modern React features, including concurrent rendering.",
    "Some pages are rendered on the server.",
    "Multiple teams will create their own stores in the same application.",
    "Server data caching (fetching, refetching) may be handled separately and is not the main focus.",
    "Assume some stores update very frequently (for example, many times per second)."
  ],
  "discussion": [
    "How would you approach designing this library?",
    "What additional requirements would you clarify?",
    "How would the library store state and notify subscribers?",
    "How would you prevent unnecessary re-renders?",
    "How would you keep the UI consistent during concurrent rendering?",
    "How would you design the extension (middleware) system?",
    "How would you make the library safe for server-side rendering?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable library architecture.",
    "Explain the public API, internal responsibilities, and data flow.",
    "Discuss subscriptions, update propagation, and extension design.",
    "Address performance, correctness, and edge cases.",
    "Justify architectural decisions and trade-offs."
  ]
}

export function App() {
  return (
    <ProblemOverview
      id={meta.id}
      title={meta.title}
      summary={meta.summary}
      difficulty={meta.difficulty}
      level={meta.level}
      duration={meta.duration}
      tags={meta.tags}
      {...content}
    />
  )
}

export default App
