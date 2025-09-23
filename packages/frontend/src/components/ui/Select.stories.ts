import type { Meta, StoryObj } from '@storybook/react'
import { Select } from './Select'

const meta = {
  title: 'UI/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

const sweetenerOptions = [
  { value: 'sugar', label: 'Sugar (Default)' },
  { value: 'honey', label: 'Honey (+₦200)' },
  { value: 'date-syrup', label: 'Date Syrup (+₦500)' },
]

const sizeOptions = [
  { value: '200ml', label: '200ml - Small Cup' },
  { value: '350ml', label: '350ml - Medium Cup' },
  { value: '500ml', label: '500ml - Large Cup' },
  { value: '550ml', label: '550ml - Small Bowl' },
  { value: '1l', label: '1L - Big Bowl' },
  { value: '4l', label: '4L - Family Size' },
]

export const Default: Story = {
  args: {
    options: sweetenerOptions,
    placeholder: 'Choose sweetener',
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Sweetener Option',
    options: sweetenerOptions,
    placeholder: 'Select sweetener',
  },
}

export const ProductSize: Story = {
  args: {
    label: 'Product Size',
    options: sizeOptions,
    placeholder: 'Select size',
  },
}

export const WithError: Story = {
  args: {
    label: 'Required Selection',
    options: sweetenerOptions,
    error: 'Please select an option',
    placeholder: 'Select an option',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Sweetener Preference',
    options: sweetenerOptions,
    helperText: 'Natural sweeteners available at additional cost',
    placeholder: 'Choose your sweetener',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Select',
    options: sweetenerOptions,
    disabled: true,
    value: 'sugar',
  },
}