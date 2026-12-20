import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Navbar } from './Navbar'

const meta = preview.meta({
  component: Navbar,
  args: {
    onHome: fn(),
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const brand = canvas.getByRole('button', { name: 'Frontend System Design' })
    await expect(brand).toBeVisible()
    await expect(canvas.getByRole('link', { name: /InterviewPro\.info/i })).toBeVisible()
    await userEvent.click(brand)
    await expect(args.onHome).toHaveBeenCalledTimes(1)
  },
})

export const WithProblem = meta.story({
  args: {
    currentProblem: { id: 1, title: 'Notification System' },
    wide: true,
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText('Notification System')).toBeVisible()
    const backButton = canvas.getByRole('button', { name: /All problems/i })
    await expect(backButton).toBeVisible()
    await userEvent.click(backButton)
    await expect(args.onHome).toHaveBeenCalledTimes(1)
  },
})
