import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('02-autocomplete-search')

const content = {
  "brief": "Design and build a reusable autocomplete (typeahead) search component for a modern web application.",
  "description": [
    "As users type into a search input, the application should display a list of relevant suggestions that update in real time, allowing users to quickly find and select what they are looking for."
  ],
  "examples": [
    "A user searches for products in an e-commerce store.",
    "A user looks up a teammate by name in a messaging app.",
    "A user searches for a city while booking a trip.",
    "A user searches for repositories, files, or commands in a developer tool.",
    "A user revisits a recent search from an empty search box."
  ],
  "details": [
    "The component should feel instant, return accurate results, and work reliably even on slow or unstable networks."
  ],
  "task": "Your task is to design an autocomplete search system that delivers relevant suggestions quickly, handles rapid typing gracefully, and provides an accessible user experience.",
  "scenario": [
    "You are working on a large product with search inputs in many places: the global header, filters, user pickers, and settings pages.",
    "Currently, each team builds its own search input. Some fire a network request on every keystroke, some show outdated results when responses arrive out of order, and most cannot be used with a keyboard or screen reader.",
    "The engineering team has decided to build a single, reusable autocomplete component that every team can adopt.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Display suggestions as the user types into the search input."
    },
    {
      "text": "Fetch suggestions from a remote search API."
    },
    {
      "text": "Highlight the portion of each suggestion that matches the user's query."
    },
    {
      "text": "Allow users to navigate suggestions using the keyboard (Up, Down, Enter, Escape)."
    },
    {
      "text": "Allow users to select a suggestion using the mouse or touch."
    },
    {
      "text": "Display loading, empty (\"no results\"), and error states."
    },
    {
      "text": "Show recent or popular searches when the input is focused but empty."
    },
    {
      "text": "Always display results that correspond to the latest query the user typed."
    },
    {
      "text": "Avoid sending unnecessary requests while the user is typing quickly."
    },
    {
      "text": "Reuse previously fetched results for repeated queries."
    },
    {
      "text": "Support custom rendering of suggestion items (icons, categories, subtitles)."
    },
    {
      "text": "Allow users to clear the input and dismiss the suggestion list."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Responsiveness",
      "description": "Typing must never feel blocked or delayed."
    },
    {
      "name": "Performance",
      "description": "Minimize redundant network requests and re-renders."
    },
    {
      "name": "Correctness",
      "description": "Out-of-order responses must never overwrite newer results."
    },
    {
      "name": "Accessibility",
      "description": "The component must be fully usable with a keyboard and screen readers."
    },
    {
      "name": "Reusability",
      "description": "The component should be configurable for different data sources and item layouts."
    },
    {
      "name": "Reliability",
      "description": "Gracefully handle slow, failing, or flaky network conditions."
    },
    {
      "name": "Maintainability",
      "description": "Keep search logic separated from UI presentation."
    },
    {
      "name": "Compatibility",
      "description": "Work across desktop and mobile browsers, including international (IME) input."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "A search API is available and returns up to 10–20 ranked suggestions per query.",
    "The search API has rate limits and variable latency.",
    "No changes to the backend search service are required for this problem.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume users can type very quickly and edit their queries frequently."
  ],
  "discussion": [
    "How would you approach designing this component?",
    "What additional requirements would you clarify?",
    "How would you reduce the number of network requests while typing?",
    "How would you prevent outdated results from appearing?",
    "How and where would you cache results?",
    "How would you make the component accessible to keyboard and screen reader users?",
    "How would you make the component reusable for different data sources?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss async state, caching, and request lifecycle management.",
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
