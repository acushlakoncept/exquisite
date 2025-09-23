import type { Meta, StoryObj } from '@storybook/react'
import { RegisterForm } from './RegisterForm'

const meta = {
  title: 'Auth/RegisterForm',
  component: RegisterForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof RegisterForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onSubmit: (data) => {
      console.log('Registration submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 2000))
    },
    onSignIn: () => console.log('Sign in clicked'),
  },
}

export const Loading: Story = {
  args: {
    loading: true,
    onSubmit: (data) => {
      console.log('Registration submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 2000))
    },
    onSignIn: () => console.log('Sign in clicked'),
  },
}

export const WithError: Story = {
  args: {
    error: 'An account with this email already exists. Please use a different email address.',
    onSubmit: (data) => {
      console.log('Registration submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 2000))
    },
    onSignIn: () => console.log('Sign in clicked'),
  },
}

export const WithoutSignIn: Story = {
  args: {
    onSubmit: (data) => {
      console.log('Registration submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 2000))
    },
  },
}