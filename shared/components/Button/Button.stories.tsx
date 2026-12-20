import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Button } from './Button'

const meta = preview.meta({
  title: 'Shared/Button',
  component: Button,
  args: {
    children: 'Button',
    onClick: fn(),
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
})

export const Primary = meta.story({
  args: { variant: 'primary' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Button' }))
    await expect(args.onClick).toHaveBeenCalled()
  },
})

export const Secondary = meta.story({
  args: { variant: 'secondary' },
})

export const Ghost = meta.story({
  args: { variant: 'ghost' },
})

export const Danger = meta.story({
  args: { variant: 'danger', children: 'Delete' },
})

export const Loading = meta.story({
  args: { loading: true, children: 'Saving…' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled()
  },
})

export const Sizes = meta.story({
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
})
