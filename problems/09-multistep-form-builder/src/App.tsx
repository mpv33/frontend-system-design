import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('09-multistep-form-builder')

const content = {
  "brief": "Design and build a multi-step form system for a modern web application.",
  "description": [
    "The system should allow teams to create long, complex forms that are split into multiple steps, where the questions shown can change based on the user's previous answers."
  ],
  "examples": [
    "A user completes a multi-step checkout process.",
    "A customer applies for an insurance policy.",
    "A user files a tax return over several sessions.",
    "A new employee completes an onboarding questionnaire.",
    "A product team creates a new survey without writing code."
  ],
  "details": [
    "The form experience should be fast, guide users clearly through each step, and never lose the information they have already entered."
  ],
  "task": "Your task is to design a multi-step form system that supports dynamic questions, validation, saved progress, and an accessible user experience.",
  "scenario": [
    "You are working on a platform where many teams build forms: onboarding flows, applications, surveys, and checkout processes.",
    "Currently, every form is hand-coded. Building a new form takes weeks, validation rules are duplicated and inconsistent, users lose their progress when they refresh the page, and large forms become slow to type into.",
    "The engineering team has decided to build a reusable form system that allows forms to be defined through configuration instead of custom code.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Render forms from a configuration that defines steps, fields, and rules."
    },
    {
      "text": "Support common field types: text, number, date, select, checkbox, radio, file upload, and repeatable groups."
    },
    {
      "text": "Split forms into multiple steps with forward and backward navigation."
    },
    {
      "text": "Show or hide fields and steps based on previous answers."
    },
    {
      "text": "Validate fields as the user fills them in, and validate each step before moving forward."
    },
    {
      "text": "Support validations that require a server check (for example, \"username already taken\")."
    },
    {
      "text": "Display clear, field-level error messages."
    },
    {
      "text": "Save progress automatically and allow users to resume later, even after closing the browser."
    },
    {
      "text": "Display a progress indicator showing the current step."
    },
    {
      "text": "Show a review step summarizing answers before submission."
    },
    {
      "text": "Submit the completed form and handle submission errors."
    },
    {
      "text": "Allow non-developers to create and modify forms through a visual builder."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "Typing should remain fast, even in forms with hundreds of fields."
    },
    {
      "name": "Reliability",
      "description": "User input must never be lost due to refreshes or failures."
    },
    {
      "name": "Accessibility",
      "description": "Forms should be fully usable with a keyboard and screen readers."
    },
    {
      "name": "Extensibility",
      "description": "Teams should be able to add new field types and validation rules."
    },
    {
      "name": "Consistency",
      "description": "Validation behavior should be the same across all forms."
    },
    {
      "name": "Maintainability",
      "description": "Form definitions should be versionable and easy to update."
    },
    {
      "name": "Security",
      "description": "Sensitive data should be handled carefully when saving progress."
    },
    {
      "name": "Compatibility",
      "description": "Forms should work across desktop and mobile browsers."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "Form configurations are stored and served by a backend API.",
    "Forms can contain up to 200 fields across 10 or more steps.",
    "Some fields depend on the values of other fields.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume form configurations may change while some users have unfinished drafts."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you represent form configuration and conditional logic?",
    "How would you manage form state across steps?",
    "How would you handle synchronous and server-side validation?",
    "How would you save and restore drafts?",
    "How would you keep large forms fast to type into?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss form state, validation, and persistence strategies.",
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
