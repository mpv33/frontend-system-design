import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { App } from './App'

const meta = preview.meta({
  component: App,
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Coming soon')).toBeVisible()
  },
})
