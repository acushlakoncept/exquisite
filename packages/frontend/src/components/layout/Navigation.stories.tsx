import type { Meta, StoryObj } from '@storybook/react'
import { Navigation } from './Navigation'

const meta = {
  title: 'Layout/Navigation',
  component: Navigation,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Navigation>

export default meta
type Story = StoryObj<typeof meta>

const navigationItems = [
  { id: 'home', label: 'Home', href: '/', active: true },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

export const Anonymous: Story = {
  args: {
    items: navigationItems,
    cartItemCount: 0,
    onCartClick: () => console.log('Cart clicked'),
    onSignIn: () => console.log('Sign in clicked'),
  },
}

export const WithCartItems: Story = {
  args: {
    items: navigationItems,
    cartItemCount: 3,
    onCartClick: () => console.log('Cart clicked'),
    onSignIn: () => console.log('Sign in clicked'),
  },
}

export const AuthenticatedUser: Story = {
  args: {
    items: navigationItems,
    cartItemCount: 2,
    userEmail: 'john@example.com',
    onCartClick: () => console.log('Cart clicked'),
    onProfileClick: () => console.log('Profile clicked'),
    onSignOut: () => console.log('Sign out clicked'),
  },
}

export const FullCart: Story = {
  args: {
    items: navigationItems,
    cartItemCount: 15,
    userEmail: 'faith@exquisiteedibles.ng',
    onCartClick: () => console.log('Cart clicked'),
    onProfileClick: () => console.log('Profile clicked'),
    onSignOut: () => console.log('Sign out clicked'),
  },
}

export const ManyCartItems: Story = {
  args: {
    items: navigationItems,
    cartItemCount: 150, // Should show 99+
    userEmail: 'customer@example.com',
    onCartClick: () => console.log('Cart clicked'),
    onProfileClick: () => console.log('Profile clicked'),
    onSignOut: () => console.log('Sign out clicked'),
  },
}