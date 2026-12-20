import { getProblem } from '@problems/index'
import { ProblemOverview } from '@shared/components'

const meta = getProblem('07-realtime-chat')

const content = {
  "brief": "Design and build a real-time chat application for the web.",
  "description": [
    "The application should allow users to communicate instantly through direct messages and group conversations, similar to modern messaging and team collaboration tools."
  ],
  "examples": [
    "A user sends a direct message to a colleague.",
    "A team discusses a project in a group channel.",
    "A user sees that someone is typing a reply.",
    "A user scrolls back through months of message history.",
    "A user writes messages on a train with an unstable connection."
  ],
  "details": [
    "The chat experience should feel instant, keep messages in the correct order, and never lose a message the user has sent."
  ],
  "task": "Your task is to design a chat system that delivers messages in real time, handles unreliable networks, and provides a smooth user experience.",
  "scenario": [
    "You are working on a team collaboration product used by thousands of companies.",
    "Users have reported that messages sometimes appear out of order, sent messages disappear when the connection drops, unread counts are often incorrect, and scrolling through long conversations becomes slow.",
    "The engineering team has decided to rebuild the chat experience in the web application.",
    "You have been asked to design this system."
  ],
  "functionalRequirements": [
    {
      "text": "Send and receive messages in real time."
    },
    {
      "text": "Support direct messages and group channels."
    },
    {
      "text": "Display a list of conversations with unread message counts."
    },
    {
      "text": "Show messages immediately after the user sends them."
    },
    {
      "text": "Display delivery status for sent messages (sending, sent, failed)."
    },
    {
      "text": "Allow users to retry messages that failed to send."
    },
    {
      "text": "Show typing indicators and read receipts."
    },
    {
      "text": "Load older messages when scrolling up through history."
    },
    {
      "text": "Allow users to compose and send messages while offline, delivering them when connectivity returns."
    },
    {
      "text": "Display user online/offline presence."
    },
    {
      "text": "Support editing and deleting messages."
    },
    {
      "text": "Notify users about new messages in other conversations."
    }
  ],
  "nonFunctionalRequirements": [
    {
      "name": "Low Latency",
      "description": "Messages should appear for recipients within a fraction of a second."
    },
    {
      "name": "Reliability",
      "description": "Messages must never be lost or duplicated."
    },
    {
      "name": "Ordering",
      "description": "Messages should appear in a consistent, correct order for all participants."
    },
    {
      "name": "Performance",
      "description": "Long conversations should scroll smoothly."
    },
    {
      "name": "Resilience",
      "description": "The application should recover automatically from network interruptions."
    },
    {
      "name": "Accessibility",
      "description": "New messages and conversation updates should be accessible to screen reader users."
    },
    {
      "name": "Scalability",
      "description": "The client should handle many active conversations efficiently."
    },
    {
      "name": "Compatibility",
      "description": "The application should work across modern desktop and mobile browsers."
    }
  ],
  "constraints": [
    "The application is built using React and TypeScript.",
    "A backend service provides real-time messaging and an API for message history.",
    "Conversations can contain tens of thousands of messages.",
    "End-to-end encryption and voice/video calls are out of scope for this problem.",
    "The solution should support desktop and mobile screen sizes.",
    "Assume users frequently experience unstable or intermittent network connections."
  ],
  "discussion": [
    "How would you approach designing this system?",
    "What additional requirements would you clarify?",
    "How would the client receive messages in real time?",
    "How would you make sent messages appear instantly and handle failures?",
    "How would you keep messages ordered and avoid duplicates?",
    "How would you support offline messaging and reconnection?",
    "How would you render very long conversations efficiently?",
    "What edge cases would you consider?"
  ],
  "deliverables": [
    "Clarify ambiguous requirements.",
    "Define functional and non-functional requirements.",
    "Design a scalable frontend architecture.",
    "Explain component responsibilities and data flow.",
    "Discuss real-time communication, local state, and synchronization.",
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
