import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('04-file-explorer')

const content = {
  "brief": "Design and build a reusable file explorer (nested tree) component for a modern web application.",
  "description": [
    "The component should display hierarchical data as an expandable tree, allowing users to browse, organize, and manage nested items of any depth."
  ],
  "examples": [
    "A developer browses project files in an online code editor.",
    "A user organizes documents into folders in a cloud storage app.",
    "A user reads and replies to threaded comments.",
    "An admin manages a nested category or organization hierarchy.",
    "A user moves a file from one folder to another."
  ],
  "details": [
    "The component should remain fast and easy to use, even when the hierarchy contains thousands of items."
  ],
  "task": "Your task is to design a file explorer system that supports deep hierarchies, common file operations, and an accessible user experience.",
  "scenario": [
    "You are working on a product that displays hierarchical data in several places: a project file sidebar, a document library, and nested comment threads.",
    "Currently, each feature implements its own tree. Large folders freeze the page, moving items sometimes corrupts the hierarchy, and the trees are not usable with a keyboard.",
    "The engineering team has decided to build a single, reusable tree component that can power all of these experiences.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Display nested folders and files with unlimited depth."
    },
    {
      "text": "Expand and collapse folders."
    },
    {
      "text": "Load folder contents on demand when a folder is opened for the first time."
    },
    {
      "text": "Create new files and folders."
    },
    {
      "text": "Rename files and folders inline."
    },
    {
      "text": "Delete files and folders, including non-empty folders."
    },
    {
      "text": "Move items by dragging and dropping them into other folders."
    },
    {
      "text": "Select single or multiple items."
    },
    {
      "text": "Navigate the entire tree using only the keyboard."
    },
    {
      "text": "Display icons and metadata based on item type."
    },
    {
      "text": "Display loading and error states for folders that are being fetched."
    },
    {
      "text": "Preserve expanded and selected state when the tree updates."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "The tree should remain responsive with tens of thousands of items."
    },
    {
      "name": "Scalability",
      "description": "Expanding a large folder should not freeze the page."
    },
    {
      "name": "Data Integrity",
      "description": "Operations such as move, rename, and delete must keep the hierarchy consistent."
    },
    {
      "name": "Accessibility",
      "description": "The tree should be fully usable with a keyboard and screen readers."
    },
    {
      "name": "Reusability",
      "description": "The component should support different kinds of hierarchical data."
    },
    {
      "name": "Reliability",
      "description": "Failed operations should not leave the tree in an inconsistent state."
    },
    {
      "name": "Maintainability",
      "description": "Tree data logic should be separated from rendering."
    },
    {
      "name": "Compatibility",
      "description": "The component should work within a modern React application."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "Folder contents are fetched from a backend API one level at a time.",
    "The tree can contain tens of thousands of items in total.",
    "Item names must be unique within the same folder.",
    "The solution should primarily target desktop screens but remain usable on touch devices.",
    "Assume multiple operations (create, rename, move) can be performed in quick succession."
  ],
  "discussion": [
    "How would you approach designing this component?",
    "What additional requirements would you clarify?",
    "How would you represent hierarchical data in the client?",
    "How would you handle lazy loading of folder contents?",
    "How would you implement move, rename, and delete safely?",
    "How would you keep the tree fast with a very large number of items?",
    "How would you support keyboard navigation and screen readers?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss state modeling and operation lifecycle management.",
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
