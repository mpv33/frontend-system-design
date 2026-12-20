import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('14-frontend-sdk-platform')

const content = {
  "brief": "Design and build a client-side JavaScript SDK for analytics and feature flags.",
  "description": [
    "The SDK will be embedded into many websites and web applications, both internal and owned by external customers, to track user behavior and control which features users see."
  ],
  "examples": [
    "A product team tracks when users sign up or complete a purchase.",
    "A team gradually releases a new checkout flow to 10% of users.",
    "A marketing site loads the SDK with a simple script tag.",
    "A React application installs the SDK as a package.",
    "A user declines tracking consent, and no analytics data is collected."
  ],
  "details": [
    "The SDK must be lightweight, reliable, privacy-conscious, and must never break or slow down the website it runs on."
  ],
  "task": "Your task is to design an SDK that delivers accurate analytics and feature flags while being safe to embed in any website.",
  "scenario": [
    "You are working at a company that provides analytics and feature management to thousands of customers.",
    "The current SDK is large, slows down customer pages, loses events when users close the page, causes visible content flicker when feature flags load, and once crashed several customer websites due to an unhandled error.",
    "The company has decided to build a new version of the SDK.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Track custom events with properties (for example, \"Signed Up\" or \"Purchase Completed\")."
    },
    {
      "text": "Automatically track page views."
    },
    {
      "text": "Identify users and associate events with them."
    },
    {
      "text": "Evaluate feature flags to decide which features a user sees."
    },
    {
      "text": "Support percentage-based rollouts and user targeting rules."
    },
    {
      "text": "Provide consistent flag results for the same user across sessions."
    },
    {
      "text": "Update feature flags without requiring a page reload."
    },
    {
      "text": "Deliver events reliably, including when the user closes the page."
    },
    {
      "text": "Respect user privacy and consent choices."
    },
    {
      "text": "Support installation via a script tag and via a package manager."
    },
    {
      "text": "Provide integrations for popular frameworks such as React."
    },
    {
      "text": "Allow customers to configure the SDK (endpoints, sampling, debug mode)."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "The SDK must not noticeably slow down page loading or interactions."
    },
    {
      "name": "Bundle Size",
      "description": "The SDK should be as small as possible."
    },
    {
      "name": "Fault Isolation",
      "description": "Errors inside the SDK must never break the host website."
    },
    {
      "name": "Reliability",
      "description": "Events should not be lost due to network failures or page closures."
    },
    {
      "name": "Privacy",
      "description": "The SDK must comply with consent requirements and avoid collecting sensitive data."
    },
    {
      "name": "Compatibility",
      "description": "The SDK must work across browsers and alongside other scripts and frameworks."
    },
    {
      "name": "Stability",
      "description": "SDK updates must not break existing customer integrations."
    },
    {
      "name": "Observability",
      "description": "The SDK team should be able to detect SDK problems in production."
    }
  ],
  "constraints": [
    "The SDK is written in TypeScript and runs in the browser.",
    "The SDK will run on thousands of websites the SDK team does not control.",
    "Backend services for event collection and flag configuration already exist.",
    "Host websites may use any framework, or none at all.",
    "The solution should work on desktop and mobile browsers.",
    "Assume host pages may have strict security policies and unreliable networks."
  ],
  "discussion": [
    "How would you approach designing this SDK?",
    "What additional requirements would you clarify?",
    "How would you load the SDK without slowing down the host page?",
    "How would you deliver events reliably and efficiently?",
    "How would you evaluate feature flags quickly and consistently?",
    "How would you prevent flicker when flags affect the UI?",
    "How would you ensure the SDK never breaks the host application?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable SDK architecture.",
    "Explain the public API, internal modules, and data flow.",
    "Discuss distribution, versioning, event delivery, and flag evaluation.",
    "Address performance, privacy, fault isolation, and edge cases.",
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
