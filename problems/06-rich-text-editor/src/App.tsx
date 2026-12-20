import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('06-rich-text-editor')

const content = {
  "brief": "Design and build an extensible rich text (WYSIWYG) editor for a modern web application.",
  "description": [
    "The editor should let users write and format documents visually, with the formatted result appearing exactly as they type, similar to editors found in modern note-taking and documentation tools."
  ],
  "examples": [
    "A user writes a document with headings, lists, and quotes.",
    "A user formats text as bold, italic, underlined, or inline code.",
    "A user inserts links, images, and code blocks.",
    "A user types `/` to open a menu and insert content blocks.",
    "A user pastes formatted content copied from another website or document."
  ],
  "details": [
    "The editor should behave predictably across browsers, preserve document structure, and never lose user content."
  ],
  "task": "Your task is to design a rich text editor that supports common formatting features, is extensible by other teams, and provides a reliable user experience.",
  "scenario": [
    "You are working on a product where users write long-form content: documentation pages, comments, product descriptions, and internal notes.",
    "The current editor relies directly on built-in browser editing behavior. Formatting differs between browsers, pasted content produces messy markup, undo behaves unpredictably, and adding new features (such as mentions or embeds) is very difficult.",
    "The engineering team has decided to build a new editor foundation that is reliable and extensible.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Support block formatting: paragraphs, headings, bulleted and numbered lists, quotes, and code blocks."
    },
    {
      "text": "Support inline formatting: bold, italic, underline, strikethrough, inline code, and links."
    },
    {
      "text": "Support keyboard shortcuts for common formatting actions."
    },
    {
      "text": "Provide a toolbar that reflects the formatting of the current selection."
    },
    {
      "text": "Support undo and redo."
    },
    {
      "text": "Support pasting content from external sources while keeping only supported formatting."
    },
    {
      "text": "Support inserting media such as images and embeds."
    },
    {
      "text": "Support a command menu for inserting blocks (for example, typing `/`)."
    },
    {
      "text": "Support input methods for languages such as Chinese, Japanese, and Korean."
    },
    {
      "text": "Allow other teams to add new features such as mentions, tables, or custom blocks."
    },
    {
      "text": "Save and load documents in a structured format."
    },
    {
      "text": "Support a read-only mode for displaying content."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Reliability",
      "description": "The editor must never lose or corrupt user content."
    },
    {
      "name": "Consistency",
      "description": "Editing behavior should be the same across supported browsers."
    },
    {
      "name": "Performance",
      "description": "Typing should remain smooth in long documents."
    },
    {
      "name": "Extensibility",
      "description": "New formatting types and features should be addable without modifying the core."
    },
    {
      "name": "Accessibility",
      "description": "The editor should be usable with a keyboard and screen readers."
    },
    {
      "name": "Security",
      "description": "Pasted or loaded content must not introduce unsafe markup."
    },
    {
      "name": "Maintainability",
      "description": "Editor logic should be testable independently from the browser DOM."
    },
    {
      "name": "Compatibility",
      "description": "The editor should work within a modern React application."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "Documents are saved to a backend API; the storage format is up to you.",
    "Documents can be long (tens of thousands of words).",
    "Real-time multi-user collaboration is out of scope for this problem.",
    "The editor must work in all modern desktop and mobile browsers.",
    "Assume users frequently paste content from other applications."
  ],
  "discussion": [
    "How would you approach designing this editor?",
    "What additional requirements would you clarify?",
    "How would you represent the document internally?",
    "How would you handle formatting changes and undo/redo?",
    "How would you deal with differences in browser editing behavior?",
    "How would you handle pasted content safely?",
    "How would you make the editor extensible for other teams?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss document modeling, editing state, and history management.",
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
