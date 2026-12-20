import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Footer } from './Footer'

const meta = preview.meta({
  component: Footer,
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Frontend System Design')).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'InterviewPro.info' })).toBeVisible()
    await expect(canvas.getByText('20 Problems · MIT License')).toBeVisible()
  },
})

export const Wide = meta.story({
  args: { wide: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Frontend System Design')).toBeVisible()
  },
})
