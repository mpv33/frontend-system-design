import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('13-micro-frontend-platform')

const content = {
  "brief": "Design and build a micro-frontend platform for a large web application.",
  "description": [
    "The platform should allow multiple independent teams to build, test, and release their own parts of a web application separately, while users experience a single, seamless product."
  ],
  "examples": [
    "The Catalog team releases a new product page without waiting for other teams.",
    "The Checkout team deploys a fix several times in one day.",
    "All sections share the same navigation, login session, and visual style.",
    "A bug in the Billing section does not break the rest of the application.",
    "A user moves between sections owned by different teams without full page reloads."
  ],
  "details": [
    "The platform should give teams independence while keeping the product fast, consistent, and reliable."
  ],
  "task": "Your task is to design a micro-frontend platform that enables independent delivery, consistent user experience, and fault isolation.",
  "scenario": [
    "You are working at a company where 15+ product teams contribute to a single large web application.",
    "All code lives in one frontend application that is released together. Releases require coordination across teams, one team's bug can block everyone's release, builds take a long time, and teams frequently conflict over shared code.",
    "The engineering leadership has decided to move to a micro-frontend architecture.",
    "You have been asked to design this platform."
  ],
  "functionalRequirements": [
    {
      "text": "Allow each team to develop and deploy its part of the application independently."
    },
    {
      "text": "Compose multiple team applications into a single product for the user."
    },
    {
      "text": "Provide shared navigation, layout, and authentication across all sections."
    },
    {
      "text": "Route users to the correct team application based on the URL."
    },
    {
      "text": "Load team applications only when they are needed."
    },
    {
      "text": "Share common libraries and UI components across team applications."
    },
    {
      "text": "Allow team applications to communicate with each other when necessary."
    },
    {
      "text": "Prevent a failure in one team application from breaking the rest of the product."
    },
    {
      "text": "Keep styles from different team applications from conflicting."
    },
    {
      "text": "Allow teams to roll back their own releases independently."
    },
    {
      "text": "Support running and testing a team application locally in isolation."
    },
    {
      "text": "Provide visibility into which version of each team application is running."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Independence",
      "description": "Teams should be able to release without coordinating with other teams."
    },
    {
      "name": "Performance",
      "description": "Page load times should remain fast despite multiple applications."
    },
    {
      "name": "Consistency",
      "description": "The product should look and behave as a single application."
    },
    {
      "name": "Fault Isolation",
      "description": "Failures should be contained to the affected section."
    },
    {
      "name": "Security",
      "description": "Loaded code should come only from trusted sources."
    },
    {
      "name": "Scalability",
      "description": "The platform should support adding more teams and applications over time."
    },
    {
      "name": "Developer Experience",
      "description": "Teams should be able to develop and test easily."
    },
    {
      "name": "Observability",
      "description": "Problems should be traceable to the responsible team and release."
    }
  ],
  "constraints": [
    "Applications are built primarily using React and TypeScript.",
    "15+ teams each own one or more product areas.",
    "Teams release on different schedules, from several times a day to once a week.",
    "Some teams may need to upgrade shared libraries at different times.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume the existing application must be migrated gradually rather than rewritten all at once."
  ],
  "discussion": [
    "How would you approach designing this platform?",
    "What additional requirements would you clarify?",
    "How would you compose multiple team applications into one product?",
    "How would you share common libraries without duplicating them?",
    "How would teams communicate and share state safely?",
    "How would you isolate failures and styles between applications?",
    "How would you keep performance acceptable as more applications are added?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable platform architecture.",
    "Explain component responsibilities, boundaries, and data flow.",
    "Discuss composition, dependency sharing, deployment, and governance.",
    "Address performance, security, fault isolation, and edge cases.",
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
