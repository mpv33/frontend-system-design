import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { ProblemOverview } from './ProblemOverview'

const meta = preview.meta({
  component: ProblemOverview,
  args: {
    id: 1,
    title: 'Notification System',
    summary: 'Design a scalable, accessible notification infrastructure for a modern frontend application.',
    difficulty: 'medium',
    level: 'Senior+',
    duration: '45–60 min',
    tags: ['React', 'TypeScript', 'Accessibility'],
    brief: 'Design and build a reusable notification system for a modern web application.',
    description: ['The application should allow different parts of the product to display contextual notifications.'],
    examples: ['A user successfully saves their profile.', 'A file upload fails.'],
    details: ['The notification system should provide a consistent experience across the application.'],
    task: 'Your task is to design a notification system that can handle multiple notifications.',
    scenario: ['You are working on a large-scale web application with multiple teams.'],
    functionalRequirements: [
      { text: 'Display notifications with different types:', subItems: ['Success', 'Error', 'Warning', 'Information'] },
      { text: 'Allow users to manually dismiss notifications.' },
    ],
    nonFunctionalRequirements: [
      { name: 'Reusability', description: 'The notification system should be usable across modules.' },
      { name: 'Accessibility', description: 'Notifications should be accessible to screen reader users.' },
    ],
    constraints: ['The application is built using React and TypeScript.'],
    discussion: ['How would you approach designing this system?'],
    deliverables: ['Clarify ambiguous requirements.'],
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Notification System' })).toBeVisible()
    await expect(canvas.getByRole('heading', { level: 2, name: '3. Functional Requirements' })).toBeVisible()
    await expect(canvas.getByText('Information')).toBeVisible()
    await expect(canvas.getByRole('complementary', { name: 'Solution' })).toBeVisible()
    await expect(canvas.getByText('Coming soon')).toBeVisible()
  },
})

export const VeryHard = meta.story({
  args: { id: 17, title: 'Browser IDE', difficulty: 'very-hard', level: 'Staff+', duration: '60 min' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Very Hard')).toBeVisible()
    await expect(canvas.getByText('Staff+')).toBeVisible()
  },
})
