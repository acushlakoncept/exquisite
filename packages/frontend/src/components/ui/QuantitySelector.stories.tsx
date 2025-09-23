import type { Meta, StoryObj } from '@storybook/react'
import { QuantitySelector } from './QuantitySelector'
import { useState } from 'react'

const meta = {
  title: 'UI/QuantitySelector',
  component: QuantitySelector,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof QuantitySelector>

export default meta
type Story = StoryObj<typeof meta>

const QuantitySelectorWithState = (args: any) => {
  const [value, setValue] = useState(args.value || 1)
  return <QuantitySelector {...args} value={value} onChange={setValue} />
}

export const Default: Story = {
  render: (args) => <QuantitySelectorWithState {...args} />,
  args: {
    value: 1,
  },
}

export const WithCustomRange: Story = {
  render: (args) => <QuantitySelectorWithState {...args} />,
  args: {
    value: 5,
    min: 2,
    max: 10,
  },
}

export const Small: Story = {
  render: (args) => <QuantitySelectorWithState {...args} />,
  args: {
    value: 1,
    size: 'sm',
  },
}

export const Large: Story = {
  render: (args) => <QuantitySelectorWithState {...args} />,
  args: {
    value: 1,
    size: 'lg',
  },
}

export const Disabled: Story = {
  render: (args) => <QuantitySelectorWithState {...args} />,
  args: {
    value: 1,
    disabled: true,
  },
}

export const InCartContext: Story = {
  render: () => {
    const [quantities, setQuantities] = useState({ item1: 2, item2: 1, item3: 5 })

    const updateQuantity = (itemId: string, quantity: number) => {
      setQuantities(prev => ({ ...prev, [itemId]: quantity }))
    }

    return (
      <div className="space-y-4 p-4 border rounded-lg">
        <h3 className="font-semibold">Shopping Cart Items</h3>

        <div className="flex items-center justify-between">
          <span>Greek Yogurt Parfait</span>
          <QuantitySelector
            value={quantities.item1}
            onChange={(value) => updateQuantity('item1', value)}
            min={1}
            max={10}
          />
        </div>

        <div className="flex items-center justify-between">
          <span>Premium Granola</span>
          <QuantitySelector
            value={quantities.item2}
            onChange={(value) => updateQuantity('item2', value)}
            min={1}
            max={5}
          />
        </div>

        <div className="flex items-center justify-between">
          <span>Banana Bread</span>
          <QuantitySelector
            value={quantities.item3}
            onChange={(value) => updateQuantity('item3', value)}
            min={1}
            max={20}
          />
        </div>
      </div>
    )
  },
}