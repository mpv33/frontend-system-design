import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('01-notification-system')

const content = {
  "brief": "Design and build a reusable notification system for a modern web application.",
  "description": [
    "The application should allow different parts of the product to display contextual notifications to users when certain events occur, such as successful operations, errors, warnings, or general information."
  ],
  "examples": [
    "A user successfully saves their profile.",
    "A file upload fails.",
    "A background process completes.",
    "A user copies a link to the clipboard.",
    "A network request fails."
  ],
  "details": [
    "The notification system should provide a consistent experience across the application without requiring individual pages or components to implement their own notification logic."
  ],
  "task": "Your task is to design a notification system that can handle multiple notifications, support different notification types, and provide a reliable user experience.",
  "scenario": [
    "You are working on a large-scale web application with multiple teams contributing to different product modules.",
    "Currently, each team implements its own notification mechanism. This has resulted in inconsistent UI behavior, duplicated code, different notification styles, and unreliable dismissal behavior.",
    "The engineering team has decided to introduce a centralized, reusable notification system that can be used throughout the application.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Display notifications with different types:",
      "subItems": [
        "Success",
        "Error",
        "Warning",
        "Information"
      ]
    },
    {
      "text": "Display multiple notifications simultaneously."
    },
    {
      "text": "Automatically dismiss notifications after a configurable duration."
    },
    {
      "text": "Allow users to manually dismiss notifications."
    },
    {
      "text": "Support persistent notifications that do not disappear automatically."
    },
    {
      "text": "Support notification titles and descriptive messages."
    },
    {
      "text": "Allow notifications to be triggered from different parts of the application."
    },
    {
      "text": "Support optional actions within notifications, such as Retry, Undo, or View Details."
    },
    {
      "text": "Prevent excessive notifications from overwhelming the user."
    },
    {
      "text": "Support consistent notification positioning throughout the application."
    },
    {
      "text": "Handle repeated or duplicate notification events appropriately."
    },
    {
      "text": "Provide a mechanism to clear active notifications."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Reusability",
      "description": "The notification system should be usable across different application modules."
    },
    {
      "name": "Scalability",
      "description": "It should handle multiple notifications without degrading application performance."
    },
    {
      "name": "Performance",
      "description": "Notification updates should avoid unnecessary component re-renders."
    },
    {
      "name": "Accessibility",
      "description": "Notifications should be accessible to users relying on screen readers and keyboard navigation."
    },
    {
      "name": "Reliability",
      "description": "Notification timers and dismissal behavior should work consistently."
    },
    {
      "name": "Maintainability",
      "description": "The system should be easy to extend with new notification types and capabilities."
    },
    {
      "name": "User Experience",
      "description": "Notifications should be readable, non-intrusive, and consistent."
    },
    {
      "name": "Compatibility",
      "description": "The system should work within a modern React application."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "The system must be reusable across multiple pages and modules.",
    "No backend or database is required for this problem.",
    "Notifications are managed on the client side.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume the application can generate multiple notification events in quick succession."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you handle multiple simultaneous notifications?",
    "How would you manage notification lifecycle and dismissal?",
    "How would you make the system reusable across the application?",
    "How would you handle accessibility?",
    "How would you ensure performance when notifications are triggered frequently?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss state and lifecycle management.",
    "Address performance, accessibility, and edge cases.",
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
