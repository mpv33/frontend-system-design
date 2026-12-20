import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('08-kanban-board')

const content = {
  "brief": "Design and build a Kanban board for a project management web application.",
  "description": [
    "The board should help teams visualize and manage work by organizing tasks as cards across columns that represent stages of a workflow, such as To Do, In Progress, and Done."
  ],
  "examples": [
    "A developer moves a task from \"In Progress\" to \"Review\".",
    "A product manager reorders cards by priority within a column.",
    "A team member opens a card to update its description and assignee.",
    "A team filters the board to show only their own tasks.",
    "Two teammates rearrange cards on the same board at the same time."
  ],
  "details": [
    "The board should feel smooth and responsive, and everyone viewing it should see a consistent, up-to-date order of tasks."
  ],
  "task": "Your task is to design a Kanban board that supports intuitive task organization, team collaboration, and an accessible user experience.",
  "scenario": [
    "You are working on a project management product used by engineering, design, and operations teams.",
    "Users have reported that dragging cards feels slow on large boards, cards sometimes jump back to their old position, changes made by teammates appear only after a page refresh, and the board cannot be used without a mouse.",
    "The engineering team has decided to rebuild the board experience.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Display a board with multiple columns, each containing a list of cards."
    },
    {
      "text": "Move cards within a column to change their order."
    },
    {
      "text": "Move cards between columns."
    },
    {
      "text": "Reorder, add, rename, and delete columns."
    },
    {
      "text": "Create, edit, and delete cards."
    },
    {
      "text": "Open a card to view and edit details (description, assignee, labels, due date)."
    },
    {
      "text": "Reflect moves and edits immediately in the interface."
    },
    {
      "text": "Show changes made by other users in real time."
    },
    {
      "text": "Filter and search cards by assignee, label, or text."
    },
    {
      "text": "Allow cards to be moved using only the keyboard."
    },
    {
      "text": "Handle boards with hundreds of cards per column."
    },
    {
      "text": "Restore the correct state if a change fails to save."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "Dragging should feel smooth, even on large boards."
    },
    {
      "name": "Consistency",
      "description": "All users should eventually see the same order of cards."
    },
    {
      "name": "Responsiveness",
      "description": "User actions should be reflected instantly."
    },
    {
      "name": "Reliability",
      "description": "Failed updates should never leave the board in an incorrect state."
    },
    {
      "name": "Accessibility",
      "description": "All board actions should be possible with a keyboard and understandable to screen readers."
    },
    {
      "name": "Scalability",
      "description": "The board should handle many columns and cards efficiently."
    },
    {
      "name": "Maintainability",
      "description": "Board logic should be separated from drag-and-drop interactions."
    },
    {
      "name": "Compatibility",
      "description": "The board should work on desktop and touch devices."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "A backend API stores boards, columns, and cards and can broadcast updates to connected users.",
    "Boards can contain up to 20 columns and several hundred cards per column.",
    "Multiple users may edit the same board simultaneously.",
    "The solution should primarily target desktop screens but support touch devices.",
    "Assume users frequently reorder cards in quick succession."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you represent board data and card ordering?",
    "How would you make drag-and-drop smooth on large boards?",
    "How would you make moves feel instant while handling failures?",
    "How would you handle conflicting changes from multiple users?",
    "How would you make drag-and-drop accessible?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss state management, ordering, and real-time synchronization.",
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
