import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('19-multitenant-platform')

const content = {
  "brief": "Design and build a multi-tenant frontend platform for an enterprise software product.",
  "description": [
    "A single frontend application should serve thousands of customer organizations (tenants). Each tenant gets its own branding, features, permissions, and settings, while all tenants share the same codebase."
  ],
  "examples": [
    "A customer accesses the product through their own custom domain.",
    "A customer applies its company logo, colors, and fonts.",
    "A premium customer has access to features that basic customers do not.",
    "An administrator can manage users, while a viewer can only read data.",
    "A customer adds custom fields to its records."
  ],
  "details": [
    "Every tenant should feel like the product was built for them, and no tenant should ever see another tenant's data or branding."
  ],
  "task": "Your task is to design a multi-tenant platform that supports per-tenant customization and permissions while guaranteeing strict tenant isolation.",
  "scenario": [
    "You are working at a fast-growing enterprise software company serving 5,000+ business customers.",
    "Currently, large customers receive custom forks of the frontend for their branding and special features. Maintaining these forks has become very expensive, releases are delayed, and a recent caching bug briefly showed one customer's logo to another customer.",
    "The company has decided to build a single multi-tenant frontend platform.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Identify the current tenant from its subdomain or custom domain."
    },
    {
      "text": "Load tenant-specific configuration when the application starts."
    },
    {
      "text": "Apply tenant branding: logo, colors, fonts, and favicon."
    },
    {
      "text": "Enable or disable features and modules per tenant based on their plan."
    },
    {
      "text": "Show or hide UI and actions based on user roles and permissions."
    },
    {
      "text": "Support tenant-specific settings such as language, timezone, and currency."
    },
    {
      "text": "Support tenant-defined custom fields in forms and tables."
    },
    {
      "text": "Allow tenant administrators to update branding and settings."
    },
    {
      "text": "Allow internal support staff to view the application as a specific tenant, safely."
    },
    {
      "text": "Allow users who belong to multiple tenants to switch between them."
    },
    {
      "text": "Roll out new features gradually to selected tenants."
    },
    {
      "text": "Prevent any data, configuration, or cached content from being shared across tenants."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Isolation",
      "description": "Tenant data and configuration must never leak to another tenant."
    },
    {
      "name": "Performance",
      "description": "Tenant customization must not slow down the application or cause visual flashes."
    },
    {
      "name": "Scalability",
      "description": "The platform must support thousands of tenants without per-tenant code changes."
    },
    {
      "name": "Security",
      "description": "Permissions must be enforced consistently and safely."
    },
    {
      "name": "Maintainability",
      "description": "All tenants must run on a single shared codebase."
    },
    {
      "name": "Flexibility",
      "description": "Tenants should be able to customize their experience within defined limits."
    },
    {
      "name": "Reliability",
      "description": "A misconfigured tenant should not affect other tenants."
    },
    {
      "name": "Accessibility",
      "description": "Tenant branding must not compromise accessibility (for example, color contrast)."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript with server-side rendering.",
    "The platform serves 5,000+ tenants with very different sizes and needs.",
    "Backend services provide tenant configuration, permissions, and data.",
    "Some tenants use custom domains; others use subdomains.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume tenant configuration can change at any time without a new deployment."
  ],
  "discussion": [
    "How would you approach designing this platform?",
    "What additional requirements would you clarify?",
    "How would the application identify and load the correct tenant?",
    "How would you apply tenant branding without visual flashes?",
    "How would you implement feature gating and role-based permissions in the UI?",
    "How would you guarantee tenant isolation, including caching?",
    "How would you support tenant-specific customizations without code forks?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable platform architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss tenant resolution, configuration, permissions, and customization strategies.",
    "Address performance, isolation, security, and edge cases.",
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
