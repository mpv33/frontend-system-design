import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('05-news-feed')

const content = {
  "brief": "Design and build the news feed experience for a social web application.",
  "description": [
    "The feed should display a continuous stream of posts from people and pages a user follows, letting them browse content, interact with posts, and share their own updates."
  ],
  "examples": [
    "A user scrolls through hundreds of posts in a single session.",
    "A user likes or comments on a post.",
    "A user publishes a new post with images.",
    "A user sees a \"New posts available\" prompt while browsing.",
    "A user opens a post and returns to the same position in the feed."
  ],
  "details": [
    "The feed should feel fast, smooth, and stable, even during long browsing sessions on mobile devices."
  ],
  "task": "Your task is to design a news feed system that loads content continuously, supports user interactions, and provides a reliable user experience.",
  "scenario": [
    "You are working on a social platform with millions of daily active users. The feed is the most visited page in the product.",
    "Currently, the feed becomes slow after users scroll for a few minutes, the page jumps while images load, likes take a long time to appear, and users lose their scroll position after opening a post.",
    "The engineering team has decided to rebuild the feed experience from the ground up.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Display a feed of posts containing text, images, videos, and links."
    },
    {
      "text": "Load more posts automatically as the user scrolls."
    },
    {
      "text": "Allow users to like, unlike, and comment on posts."
    },
    {
      "text": "Reflect user interactions immediately in the interface."
    },
    {
      "text": "Allow users to create new posts with text and media."
    },
    {
      "text": "Notify users when new posts are available without disrupting their current position."
    },
    {
      "text": "Allow users to refresh the feed."
    },
    {
      "text": "Preserve the scroll position when navigating away and returning."
    },
    {
      "text": "Display loading, empty, and error states."
    },
    {
      "text": "Keep post data consistent wherever the same post appears."
    },
    {
      "text": "Avoid displaying duplicate posts as new content arrives."
    },
    {
      "text": "Support different post layouts and types."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Performance",
      "description": "Scrolling should stay smooth during long browsing sessions."
    },
    {
      "name": "Scalability",
      "description": "The feed should handle hundreds of loaded posts without slowing down."
    },
    {
      "name": "Visual Stability",
      "description": "Content should not shift unexpectedly as media loads."
    },
    {
      "name": "Responsiveness",
      "description": "User interactions should feel instant."
    },
    {
      "name": "Accessibility",
      "description": "The feed should be usable with a keyboard and screen readers."
    },
    {
      "name": "Reliability",
      "description": "Failed interactions should be recoverable without losing user input."
    },
    {
      "name": "Maintainability",
      "description": "New post types should be easy to add."
    },
    {
      "name": "Compatibility",
      "description": "The feed should work across desktop and mobile browsers."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "A backend API returns feed posts in pages and supports interactions such as likes and comments.",
    "New posts can be added to the feed while the user is browsing.",
    "Many users access the feed on mid-range mobile devices with slow networks.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume users may scroll through hundreds of posts in a single session."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would you load posts continuously as the user scrolls?",
    "How would you keep the feed fast after hundreds of posts are loaded?",
    "How would you make likes and new posts feel instant?",
    "How would you prevent layout shifts when media loads?",
    "How would you handle new posts arriving while the user is reading?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss data fetching, caching, and state management.",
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
