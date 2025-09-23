import type { Meta, StoryObj } from '@storybook/react'
import { LoginForm } from './LoginForm'

const meta = {
  title: 'Auth/LoginForm',
  component: LoginForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LoginForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onSubmit: (data) => {
      console.log('Login submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 1000))
    },
    onForgotPassword: () => console.log('Forgot password clicked'),
    onSignUp: () => console.log('Sign up clicked'),
  },
}

export const Loading: Story = {
  args: {
    loading: true,
    onSubmit: (data) => {
      console.log('Login submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 1000))
    },
    onForgotPassword: () => console.log('Forgot password clicked'),
    onSignUp: () => console.log('Sign up clicked'),
  },
}

export const WithError: Story = {
  args: {
    error: 'Invalid email or password. Please try again.',
    onSubmit: (data) => {
      console.log('Login submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 1000))
    },
    onForgotPassword: () => console.log('Forgot password clicked'),
    onSignUp: () => console.log('Sign up clicked'),
  },
}

export const MinimalActions: Story = {
  args: {
    onSubmit: (data) => {
      console.log('Login submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 1000))
    },
  },
}

export const WithoutSignUp: Story = {
  args: {
    onSubmit: (data) => {
      console.log('Login submitted:', data)
      return new Promise((resolve) => setTimeout(resolve, 1000))
    },
    onForgotPassword: () => console.log('Forgot password clicked'),
  },
}