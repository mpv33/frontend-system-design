import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('15-high-traffic-ecommerce')

const content = {
  "brief": "Design and build the frontend for a high-traffic e-commerce storefront.",
  "description": [
    "The storefront should let shoppers discover products, view product details, and complete purchases, while serving millions of visitors, including large traffic spikes during sales events."
  ],
  "examples": [
    "A shopper browses a category page and filters products by price and brand.",
    "A shopper opens a product page and switches between sizes and colors.",
    "A shopper adds items to the cart and proceeds to checkout.",
    "A product page appears near the top of search engine results.",
    "Millions of shoppers visit the site at the same moment a flash sale begins."
  ],
  "details": [
    "The storefront must load quickly on mobile devices, rank well in search engines, and always show accurate prices and stock availability."
  ],
  "task": "Your task is to design an e-commerce frontend that delivers excellent performance, discoverability, and reliability at scale.",
  "scenario": [
    "You are working at a large online retailer whose storefront serves millions of shoppers daily.",
    "The current site loads slowly on mobile devices, product pages rank poorly in search results, the site struggled during the last major sale, and shoppers sometimes see incorrect prices or add out-of-stock items to their cart.",
    "The company has decided to rebuild the storefront frontend.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Display product listing pages with filtering, sorting, and pagination."
    },
    {
      "text": "Display product detail pages with images, descriptions, reviews, and recommendations."
    },
    {
      "text": "Allow shoppers to switch product options (size, color) instantly."
    },
    {
      "text": "Display accurate, up-to-date prices and stock availability."
    },
    {
      "text": "Allow shoppers to add, update, and remove items in their cart."
    },
    {
      "text": "Keep the cart consistent across tabs and devices for signed-in users."
    },
    {
      "text": "Support a guided checkout flow."
    },
    {
      "text": "Show personalized content such as recommendations and recently viewed items."
    },
    {
      "text": "Make product and category pages discoverable by search engines and shareable on social media."
    },
    {
      "text": "Support product search with suggestions."
    },
    {
      "text": "Support multiple regions, currencies, and languages."
    },
    {
      "text": "Continue working during extreme traffic spikes, such as flash sales."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "Pages should load quickly and respond immediately to interactions, especially on mobile devices."
    },
    {
      "name": "Visual Stability",
      "description": "Page content should not shift unexpectedly while loading."
    },
    {
      "name": "Scalability",
      "description": "The storefront must handle traffic spikes of 10–50x normal levels."
    },
    {
      "name": "SEO",
      "description": "Product and category pages must be fully indexable by search engines."
    },
    {
      "name": "Accuracy",
      "description": "Prices, stock, and cart totals must be correct."
    },
    {
      "name": "Availability",
      "description": "The storefront should remain available even when some backend services fail."
    },
    {
      "name": "Accessibility",
      "description": "The storefront should be accessible to all shoppers."
    },
    {
      "name": "Security",
      "description": "Checkout and customer data must be protected."
    }
  ],
  "constraints": [
    "The storefront is built using React and TypeScript with a modern server-rendering framework.",
    "Backend services for catalog, pricing, inventory, cart, and checkout already exist.",
    "The catalog contains millions of products.",
    "Most shoppers use mid-range mobile devices on variable network connections.",
    "Prices and stock can change frequently, especially during sales.",
    "Assume a significant portion of traffic comes from search engines and shared links."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you decide how and where each page is rendered?",
    "How would you make pages load fast while keeping prices and stock accurate?",
    "How would you prepare the storefront for flash-sale traffic?",
    "How would you ensure good search engine visibility?",
    "How would you manage cart state reliably?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain page composition, component responsibilities, and data flow.",
    "Discuss rendering, caching, and data freshness strategies.",
    "Address performance, SEO, accessibility, reliability, and edge cases.",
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
