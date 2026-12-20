import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('20-frontend-delivery-platform')

const content = {
  "brief": "Design and build a global frontend delivery platform.",
  "description": [
    "The platform should handle how all of a company's web applications are built, tested, deployed, and served to users around the world, allowing many teams to release changes safely and frequently."
  ],
  "examples": [
    "An engineer opens a pull request and gets a live preview link to share with a designer.",
    "A team deploys to production several times a day.",
    "A new release is first shown to a small percentage of users before everyone gets it.",
    "A bad release is rolled back within seconds.",
    "A user in Asia loads the website as quickly as a user in the United States."
  ],
  "details": [
    "The platform should make releases fast and safe for engineers, and make websites fast and reliable for users everywhere."
  ],
  "task": "Your task is to design a frontend delivery platform that supports rapid, safe releases and fast, highly available global delivery.",
  "scenario": [
    "You are working at a large company with 300+ engineers building 80+ web applications.",
    "Currently, builds take over 30 minutes, deployments are manual and risky, rolling back takes a full rebuild, users see broken pages when a deployment happens during their session, and the site went down during a regional cloud outage.",
    "The company has decided to build a unified frontend delivery platform.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Build and test frontend applications automatically on every change."
    },
    {
      "text": "Provide a unique preview environment for every pull request."
    },
    {
      "text": "Run automated quality checks (tests, performance, accessibility, bundle size) before release."
    },
    {
      "text": "Deploy applications to staging and production environments."
    },
    {
      "text": "Release new versions gradually to a percentage of users."
    },
    {
      "text": "Automatically stop and roll back releases that cause problems."
    },
    {
      "text": "Roll back to a previous version within seconds."
    },
    {
      "text": "Serve applications to users from locations close to them worldwide."
    },
    {
      "text": "Support both static and server-rendered pages."
    },
    {
      "text": "Keep users with an open browser tab working correctly during and after a deployment."
    },
    {
      "text": "Allow releases to be paused or frozen during critical business periods."
    },
    {
      "text": "Provide visibility into what version is deployed where, and by whom."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Speed",
      "description": "Builds and deployments should complete quickly to keep engineers productive."
    },
    {
      "name": "Safety",
      "description": "Bad releases should affect as few users as possible."
    },
    {
      "name": "Availability",
      "description": "Websites should remain available even during a regional outage."
    },
    {
      "name": "Performance",
      "description": "Pages should load quickly for users everywhere in the world."
    },
    {
      "name": "Scalability",
      "description": "The platform should support many teams, applications, and daily deployments."
    },
    {
      "name": "Security",
      "description": "The build and deployment process must be protected from tampering."
    },
    {
      "name": "Auditability",
      "description": "All deployments and changes should be traceable."
    },
    {
      "name": "Developer Experience",
      "description": "Teams should be able to ship with minimal platform-specific knowledge."
    }
  ],
  "constraints": [
    "Applications are built primarily with React and TypeScript using modern frameworks.",
    "300+ engineers deploy 80+ applications dozens of times per day.",
    "Users are distributed globally, and the target availability is 99.99%.",
    "Some applications are static, while others require server-side rendering.",
    "The platform can use cloud infrastructure, content delivery networks, and edge computing.",
    "Assume code repositories are large and shared by many teams."
  ],
  "discussion": [
    "How would you approach designing this platform?",
    "What additional requirements would you clarify?",
    "How would you keep builds fast as the codebase grows?",
    "How would you make deployments safe with gradual rollouts and fast rollbacks?",
    "How would you serve applications quickly to users worldwide?",
    "How would you prevent broken pages for users during deployments?",
    "How would you keep the platform available during a regional outage?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable end-to-end platform architecture.",
    "Explain component responsibilities and the flow from code change to user.",
    "Discuss build, deployment, caching, rollout, and recovery strategies.",
    "Address performance, availability, security, and edge cases.",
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
