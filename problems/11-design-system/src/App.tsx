import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('11-design-system')

const content = {
  "brief": "Design and build an enterprise design system and component library used across multiple web applications.",
  "description": [
    "The design system should give every product team a shared set of visual standards and ready-to-use UI components, so that all products look and behave consistently while teams can still build quickly."
  ],
  "examples": [
    "A team builds a new settings page using shared buttons, inputs, and dialogs.",
    "The company introduces a dark mode across all products.",
    "A newly acquired brand needs its own colors and typography.",
    "An accessibility audit requires fixing focus behavior in every dialog.",
    "A team upgrades to a new version of the component library."
  ],
  "details": [
    "The design system should be consistent, accessible, easy to adopt, and safe to upgrade."
  ],
  "task": "Your task is to design a design system that scales across many teams and products while staying flexible, accessible, and maintainable.",
  "scenario": [
    "You are working at a company with 30+ product teams building several web applications.",
    "Each team currently builds its own buttons, modals, and form controls. Products look inconsistent, accessibility issues are repeated everywhere, rebranding takes months, and teams avoid upgrading shared components because updates frequently break their pages.",
    "Leadership has decided to invest in a company-wide design system.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Define shared visual foundations: colors, typography, spacing, radius, shadows, and motion."
    },
    {
      "text": "Provide a library of reusable components (buttons, inputs, selects, dialogs, menus, tabs, tooltips, tables)."
    },
    {
      "text": "Support multiple themes, including light, dark, and high-contrast."
    },
    {
      "text": "Support multiple brands with different visual identities."
    },
    {
      "text": "Allow teams to customize component appearance within defined limits."
    },
    {
      "text": "Allow teams to build custom components using the system's behavior and accessibility foundations."
    },
    {
      "text": "Provide documentation with live examples and usage guidelines."
    },
    {
      "text": "Support component variants and sizes."
    },
    {
      "text": "Support right-to-left (RTL) languages."
    },
    {
      "text": "Publish new versions of the library that teams can adopt independently."
    },
    {
      "text": "Communicate breaking changes and help teams migrate."
    },
    {
      "text": "Keep design files and code components in sync."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Consistency",
      "description": "Products using the system should look and behave consistently."
    },
    {
      "name": "Accessibility",
      "description": "All components should meet accessibility standards by default."
    },
    {
      "name": "Performance",
      "description": "Using the library should not significantly increase application bundle size."
    },
    {
      "name": "Flexibility",
      "description": "Teams should be able to meet product-specific needs without forking components."
    },
    {
      "name": "Stability",
      "description": "Upgrades should be predictable and should not unexpectedly break products."
    },
    {
      "name": "Scalability",
      "description": "The system should support many teams, apps, and brands."
    },
    {
      "name": "Adoptability",
      "description": "The system should be easy to learn and integrate."
    },
    {
      "name": "Compatibility",
      "description": "Components should work with server-rendered and client-rendered React applications."
    }
  ],
  "constraints": [
    "Applications are built using React and TypeScript.",
    "30+ teams across several applications will consume the library.",
    "Applications use different build tools and release on different schedules.",
    "A dedicated design team maintains the visual design language.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume teams cannot all upgrade to a new version at the same time."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you structure visual foundations to support themes and brands?",
    "How would you balance consistency with flexibility for product teams?",
    "How would you ensure components are accessible by default?",
    "How would you keep the library's impact on bundle size small?",
    "How would you handle versioning, breaking changes, and adoption?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain layers, component responsibilities, and data flow.",
    "Discuss theming, distribution, versioning, and governance.",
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
