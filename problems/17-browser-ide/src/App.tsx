import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('17-browser-ide')

const content = {
  "brief": "Design and build a browser-based IDE (code playground).",
  "description": [
    "The IDE should let users write, run, and preview web projects entirely in the browser, without installing any tools on their computer, similar to modern online code editors."
  ],
  "examples": [
    "A developer creates a React project with multiple files and folders.",
    "A user gets autocomplete suggestions and error highlighting while typing.",
    "A user installs an npm package and uses it immediately.",
    "A user sees a live preview update as soon as they change the code.",
    "A user shares a link to their project with a colleague."
  ],
  "details": [
    "The IDE should feel as responsive as a desktop editor, and user code must run safely without affecting the IDE or the user's browser."
  ],
  "task": "Your task is to design a browser IDE that delivers a fast editing experience, live previews, and safe execution of untrusted code.",
  "scenario": [
    "You are working at a developer tools company that wants to launch an online coding environment for learning, prototyping, and sharing code.",
    "An early prototype freezes when projects grow beyond a few files, autocomplete makes typing laggy, an infinite loop in user code crashes the entire tab, and a security review found that user code could access the IDE's session data.",
    "The company has decided to build a production-ready browser IDE.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Create, open, rename, and delete files and folders within a project."
    },
    {
      "text": "Edit code with syntax highlighting for common web languages."
    },
    {
      "text": "Provide autocomplete, error highlighting, and go-to-definition."
    },
    {
      "text": "Install and use third-party npm packages."
    },
    {
      "text": "Build and run the project directly in the browser."
    },
    {
      "text": "Display a live preview that updates as code changes."
    },
    {
      "text": "Show console output and runtime errors from the preview."
    },
    {
      "text": "Prevent user code from accessing the IDE, its data, or other users' data."
    },
    {
      "text": "Recover gracefully from user code that crashes or runs indefinitely."
    },
    {
      "text": "Save projects automatically and restore them later."
    },
    {
      "text": "Share projects via a link and allow others to fork them."
    },
    {
      "text": "Support multiple open files with tabs and a search across the project."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Responsiveness",
      "description": "Typing and editing must remain smooth, even during heavy background work."
    },
    {
      "name": "Performance",
      "description": "The IDE should load quickly and preview changes within a fraction of a second."
    },
    {
      "name": "Security",
      "description": "User code must be fully isolated from the IDE and from other users."
    },
    {
      "name": "Resilience",
      "description": "Failures in user code must never crash the IDE."
    },
    {
      "name": "Scalability",
      "description": "The IDE should handle projects with hundreds of files and many dependencies."
    },
    {
      "name": "Reliability",
      "description": "User work must never be lost."
    },
    {
      "name": "Accessibility",
      "description": "The editor and IDE interface should be accessible with a keyboard and screen readers."
    },
    {
      "name": "Compatibility",
      "description": "The IDE should work across modern desktop browsers."
    }
  ],
  "constraints": [
    "The IDE interface is built using React and TypeScript.",
    "The primary focus is front-end projects (JavaScript, TypeScript, React).",
    "A backend is available for storing projects and serving package files, but code should run in the browser where possible.",
    "User code is untrusted and potentially malicious.",
    "The solution primarily targets desktop browsers.",
    "Assume projects can contain hundreds of files and large dependency trees."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you represent and store project files in the browser?",
    "How would you keep the editor responsive during heavy work like type checking and building?",
    "How would you build and run projects in the browser?",
    "How would you safely execute untrusted user code?",
    "How would you handle npm dependencies?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities, execution boundaries, and data flow.",
    "Discuss file management, background processing, building, and sandboxing strategies.",
    "Address performance, security, resilience, and edge cases.",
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
