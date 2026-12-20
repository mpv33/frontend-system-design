import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('16-offline-first-app')

const content = {
  "brief": "Design and build an offline-first web application.",
  "description": [
    "The application should work fully without an internet connection, allowing users to open it, view their data, and make changes, and then synchronize everything automatically when the connection returns."
  ],
  "examples": [
    "A field technician records inspection reports at a remote site with no signal.",
    "A salesperson updates customer notes on a flight.",
    "A user edits the same record on a laptop and a phone while both are offline.",
    "A user's connection drops repeatedly while saving changes.",
    "A new version of the app is released while a user has unsynced changes."
  ],
  "details": [
    "The application should feel fast at all times, and users should never lose work, regardless of network conditions."
  ],
  "task": "Your task is to design an offline-first application that works reliably without connectivity and keeps data synchronized correctly across devices.",
  "scenario": [
    "You are working on a field-service product used by technicians who frequently work in basements, rural areas, and other places with poor connectivity.",
    "The current web app shows errors or a blank screen when offline. Technicians write notes on paper and re-enter them later, changes are sometimes lost or duplicated when the network is unstable, and data edited on two devices often overwrites itself.",
    "The company has decided to rebuild the application with an offline-first approach.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Open and load the application without an internet connection."
    },
    {
      "text": "View previously loaded data while offline."
    },
    {
      "text": "Create, edit, and delete records while offline."
    },
    {
      "text": "Automatically synchronize changes when connectivity returns."
    },
    {
      "text": "Receive and apply changes made on other devices or by other users."
    },
    {
      "text": "Detect and resolve conflicting changes to the same record."
    },
    {
      "text": "Show the user the sync status of their data (synced, pending, failed)."
    },
    {
      "text": "Retry failed synchronization without creating duplicate records."
    },
    {
      "text": "Support attachments such as photos captured while offline."
    },
    {
      "text": "Allow the user to see and resolve conflicts that cannot be resolved automatically."
    },
    {
      "text": "Update the application to new versions without losing unsynced changes."
    },
    {
      "text": "Clear local data securely when the user logs out."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Reliability",
      "description": "User changes must never be lost."
    },
    {
      "name": "Correctness",
      "description": "Synchronization must not create duplicate or corrupted data."
    },
    {
      "name": "Performance",
      "description": "The application should feel instant, whether online or offline."
    },
    {
      "name": "Consistency",
      "description": "All devices should eventually reflect the same data."
    },
    {
      "name": "Resilience",
      "description": "The application should handle unstable and intermittent connections gracefully."
    },
    {
      "name": "Security",
      "description": "Locally stored data must be protected, especially on shared devices."
    },
    {
      "name": "Storage Efficiency",
      "description": "The application should manage browser storage limits responsibly."
    },
    {
      "name": "Compatibility",
      "description": "The application should work across modern mobile and desktop browsers."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "A backend API stores the authoritative data and can return changes since a given point.",
    "Users may stay offline for several days and make hundreds of changes.",
    "The same user may use multiple devices.",
    "Browser storage is limited and may be cleared by the browser under storage pressure.",
    "Assume the data schema will evolve over time through application updates."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would the application load and run without a network?",
    "Where and how would you store data on the device?",
    "How would you queue and synchronize offline changes reliably?",
    "How would you detect and resolve conflicts?",
    "How would you handle application and data schema upgrades?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss local storage, synchronization, and conflict resolution strategies.",
    "Address performance, reliability, security, and edge cases.",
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
