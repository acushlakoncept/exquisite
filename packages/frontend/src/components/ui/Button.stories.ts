import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    loading: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: 'Add to Cart',
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    children: 'View Details',
    variant: 'secondary',
  },
}

export const Outline: Story = {
  args: {
    children: 'Learn More',
    variant: 'outline',
  },
}

export const Ghost: Story = {
  args: {
    children: 'Cancel',
    variant: 'ghost',
  },
}

export const Danger: Story = {
  args: {
    children: 'Delete Item',
    variant: 'danger',
  },
}

export const Loading: Story = {
  args: {
    children: 'Processing...',
    loading: true,
  },
}

export const Disabled: Story = {
  args: {
    children: 'Out of Stock',
    disabled: true,
  },
}

export const Small: Story = {
  args: {
    children: 'Small Button',
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    children: 'Large Button',
    size: 'lg',
  },
}