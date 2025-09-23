import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './Badge'
import React from 'react'

const meta = {
  title: 'UI/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error', 'info', 'outline'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'In Stock',
  },
}

export const Success: Story = {
  args: {
    children: 'Available',
    variant: 'success',
  },
}

export const Warning: Story = {
  args: {
    children: 'Limited Stock',
    variant: 'warning',
  },
}

export const Error: Story = {
  args: {
    children: 'Out of Stock',
    variant: 'error',
  },
}

export const Info: Story = {
  args: {
    children: 'New Product',
    variant: 'info',
  },
}

export const Outline: Story = {
  args: {
    children: 'Free Delivery',
    variant: 'outline',
  },
}

export const Small: Story = {
  args: {
    children: 'Organic',
    size: 'sm',
    variant: 'success',
  },
}

export const Large: Story = {
  args: {
    children: 'Best Seller',
    size: 'lg',
    variant: 'info',
  },
}

export const ProductStatus: Story = {
  render: () => (
    <div className="flex gap-2 flex-wrap">
      <Badge variant="success">In Stock</Badge>
      <Badge variant="warning">Low Stock</Badge>
      <Badge variant="error">Out of Stock</Badge>
      <Badge variant="info" size="sm">New</Badge>
      <Badge variant="outline" size="sm">Organic</Badge>
    </div>
  ),
}