import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('18-frontend-observability')

const content = {
  "brief": "Design and build a frontend observability platform.",
  "description": [
    "The platform should help engineering teams understand how their web applications behave for real users, capturing errors, performance metrics, and user experience data, so problems can be detected, diagnosed, and fixed quickly."
  ],
  "examples": [
    "A JavaScript error starts affecting thousands of users after a release.",
    "Page load times increase for users in a specific country.",
    "An engineer investigates an error report and needs to see the original source code line.",
    "A team is alerted when a key page becomes slower than its performance target.",
    "A team compares error rates between the current and previous release."
  ],
  "details": [
    "The platform must collect useful data from millions of users without slowing down the applications it monitors."
  ],
  "task": "Your task is to design an observability platform that captures frontend errors and performance data at scale and turns it into actionable insights.",
  "scenario": [
    "You are working at a company with hundreds of internal web applications used by millions of people every day.",
    "Today, teams learn about frontend problems from customer complaints. Error logs are unreadable because the code is minified, performance regressions go unnoticed for weeks, and an earlier monitoring script was removed because it slowed pages down.",
    "The company has decided to build an internal frontend observability platform.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Capture JavaScript errors and unhandled promise rejections in the browser."
    },
    {
      "text": "Capture page load and interaction performance metrics from real users."
    },
    {
      "text": "Capture failed and slow network requests."
    },
    {
      "text": "Record the user actions leading up to an error (such as clicks and navigation)."
    },
    {
      "text": "Show readable stack traces that point to the original source code."
    },
    {
      "text": "Group similar errors into a single issue with occurrence counts."
    },
    {
      "text": "Associate errors and metrics with application releases."
    },
    {
      "text": "Provide dashboards to explore errors and performance by page, browser, device, and region."
    },
    {
      "text": "Alert teams when error rates or performance metrics exceed defined thresholds."
    },
    {
      "text": "Allow teams to define and enforce performance budgets."
    },
    {
      "text": "Control how much data is collected to manage cost and volume."
    },
    {
      "text": "Remove or mask sensitive user data before it is stored."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Minimal Overhead",
      "description": "Data collection must not noticeably affect application performance."
    },
    {
      "name": "Scalability",
      "description": "The platform must handle data from millions of users and hundreds of applications."
    },
    {
      "name": "Reliability",
      "description": "Monitoring data should be delivered even during page unloads and network failures."
    },
    {
      "name": "Fault Isolation",
      "description": "The monitoring code must never break the applications it monitors."
    },
    {
      "name": "Privacy",
      "description": "Personal and sensitive data must be protected."
    },
    {
      "name": "Timeliness",
      "description": "Critical problems should be detected and alerted on within minutes."
    },
    {
      "name": "Cost Efficiency",
      "description": "Data collection and storage costs should remain manageable."
    },
    {
      "name": "Usability",
      "description": "Engineers should be able to find the root cause of problems quickly."
    }
  ],
  "constraints": [
    "Monitored applications are built with various frameworks, mostly React and TypeScript.",
    "The platform consists of a browser library, a data ingestion pipeline, and a dashboard application.",
    "Hundreds of applications and millions of daily users will be monitored.",
    "Applications are minified in production, and source code must not be publicly exposed.",
    "Monitored applications release multiple times per day.",
    "Assume a single bad release can generate a sudden, massive spike in errors."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you capture errors and performance data in the browser without affecting performance?",
    "How would you deliver monitoring data reliably?",
    "How would you turn minified stack traces into readable ones securely?",
    "How would you group errors and detect regressions after releases?",
    "How would you control data volume and cost?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable end-to-end platform architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss data collection, ingestion, processing, and alerting strategies.",
    "Address performance, privacy, cost, reliability, and edge cases.",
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
