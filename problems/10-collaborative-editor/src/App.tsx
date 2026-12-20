import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('10-collaborative-editor')

const content = {
  "brief": "Design and build a real-time collaborative document editor for the web.",
  "description": [
    "The editor should allow multiple people to edit the same document at the same time, seeing each other's changes as they happen, similar to modern online document tools."
  ],
  "examples": [
    "A team writes a project proposal together.",
    "Two people edit the same paragraph at the same time.",
    "A user sees where their teammates' cursors are in the document.",
    "A user undoes their own change without undoing someone else's.",
    "A user keeps editing on a flight and their changes merge when they reconnect."
  ],
  "details": [
    "Every collaborator should end up seeing exactly the same document, and nobody's work should be lost."
  ],
  "task": "Your task is to design a collaborative editor that supports simultaneous editing, real-time presence, and a reliable user experience.",
  "scenario": [
    "You are working on a documentation product. Today, only one person can edit a document at a time; everyone else sees a \"locked\" message.",
    "Customers want to collaborate in real time. An earlier prototype that simply sent whole documents back and forth caused users to overwrite each other's changes and lose work.",
    "The engineering team has decided to build true real-time collaboration into the editor.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Allow multiple users to edit the same document simultaneously."
    },
    {
      "text": "Show other users' changes in real time."
    },
    {
      "text": "Apply the user's own typing instantly, without waiting for the server."
    },
    {
      "text": "Automatically resolve conflicting edits so that all users converge to the same document."
    },
    {
      "text": "Display collaborators' cursors and selections with their names."
    },
    {
      "text": "Show a list of users currently viewing the document."
    },
    {
      "text": "Support undo and redo that affect only the current user's changes."
    },
    {
      "text": "Allow users to continue editing while offline and merge changes when they reconnect."
    },
    {
      "text": "Indicate the connection and sync status to the user."
    },
    {
      "text": "Persist the document so it can be reopened later."
    },
    {
      "text": "Support viewing the document's version history."
    },
    {
      "text": "Support basic rich text formatting while collaborating."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Consistency",
      "description": "All collaborators must eventually see an identical document."
    },
    {
      "name": "Low Latency",
      "description": "Local typing should feel instant; remote changes should appear quickly."
    },
    {
      "name": "Reliability",
      "description": "No edit should ever be lost, including during disconnections."
    },
    {
      "name": "Scalability",
      "description": "Support dozens of simultaneous editors on a single document."
    },
    {
      "name": "Performance",
      "description": "Large documents with long edit histories should remain responsive."
    },
    {
      "name": "Accessibility",
      "description": "Collaboration features should be accessible to screen reader users."
    },
    {
      "name": "Security",
      "description": "Only authorized users should be able to view or edit a document."
    },
    {
      "name": "Compatibility",
      "description": "The editor should work across modern desktop browsers."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "A backend service can relay messages between connected users and store documents.",
    "Up to 50 users may edit the same document concurrently.",
    "Users may go offline for extended periods and make many changes.",
    "The solution should primarily target desktop browsers.",
    "Assume network latency between users can vary significantly."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you ensure all users end up with the same document?",
    "How would you make local typing instant while staying in sync?",
    "How would you implement live cursors and presence?",
    "How would you handle per-user undo in a shared document?",
    "How would you support offline editing and reconnection?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss conflict resolution, synchronization, and presence strategies.",
    "Address performance, accessibility, security, and edge cases.",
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
