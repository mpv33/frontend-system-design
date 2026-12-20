import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('03-data-table-grid')

const content = {
  "brief": "Design and build a reusable data table (data grid) component for an enterprise web application.",
  "description": [
    "The table should let users view, explore, and act on large sets of structured data, such as records, transactions, or reports, directly in the browser."
  ],
  "examples": [
    "An admin views a list of 50,000 users.",
    "A finance team reviews thousands of transactions.",
    "An operations team monitors orders and their statuses.",
    "A sales team sorts and filters a list of leads.",
    "An analyst resizes and hides columns to focus on relevant data."
  ],
  "details": [
    "The table should remain smooth and responsive regardless of how much data it displays."
  ],
  "task": "Your task is to design a data table system that handles large datasets, supports common data exploration features, and provides an accessible user experience.",
  "scenario": [
    "You are working on an enterprise platform where nearly every page contains a table: users, invoices, orders, audit logs, and reports.",
    "Currently, each team builds its own table. Large tables freeze the browser, sorting and filtering behave inconsistently, and column settings are lost when users navigate away.",
    "The engineering team has decided to build a single, reusable data table component that all teams can adopt.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Display tabular data with configurable columns."
    },
    {
      "text": "Handle datasets containing tens of thousands of rows and dozens of columns."
    },
    {
      "text": "Sort data by one or more columns (ascending and descending)."
    },
    {
      "text": "Filter data by column values and through a global search."
    },
    {
      "text": "Support pagination or continuous scrolling through large datasets."
    },
    {
      "text": "Allow users to resize, reorder, and show or hide columns."
    },
    {
      "text": "Keep the header row (and optionally key columns) visible while scrolling."
    },
    {
      "text": "Support single-row, multi-row, and select-all row selection."
    },
    {
      "text": "Support custom rendering for cells and headers (badges, links, actions)."
    },
    {
      "text": "Display loading, empty, and error states."
    },
    {
      "text": "Support both client-side and server-side data operations."
    },
    {
      "text": "Preserve user table preferences (sorting, filters, column layout) across visits."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "Scrolling, sorting, and filtering should remain smooth with large datasets."
    },
    {
      "name": "Scalability",
      "description": "Rendering cost should not grow linearly with the total number of rows."
    },
    {
      "name": "Memory Efficiency",
      "description": "Memory usage should remain predictable as data grows."
    },
    {
      "name": "Accessibility",
      "description": "The table should be navigable with a keyboard and understandable to screen readers."
    },
    {
      "name": "Reusability",
      "description": "The component should be usable across many different pages and data types."
    },
    {
      "name": "Extensibility",
      "description": "Teams should be able to customize styling and behavior without forking the component."
    },
    {
      "name": "Maintainability",
      "description": "Data logic should be separated from presentation."
    },
    {
      "name": "Compatibility",
      "description": "The component should work within a modern React application."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "Datasets can contain up to 50,000 rows and 50 columns.",
    "Some datasets are fully loaded on the client; others must be fetched from the server page by page.",
    "Rows have a default fixed height, but some cells may contain wrapped content.",
    "The solution should primarily target desktop screens but remain usable on tablets.",
    "Assume users frequently change sorting and filters while exploring data."
  ],
  "discussion": [
    "How would you approach designing this component?",
    "What additional requirements would you clarify?",
    "How would you render tens of thousands of rows without freezing the browser?",
    "When would you perform sorting and filtering on the client versus the server?",
    "How would you structure table state (sorting, filters, selection, columns)?",
    "How would you support keyboard navigation and screen readers?",
    "How would you make the component extensible for different teams?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss state management and data-processing strategies.",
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
