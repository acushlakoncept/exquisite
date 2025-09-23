import type { Meta, StoryObj } from '@storybook/react'
import { CartSummary } from './CartSummary'

const meta = {
  title: 'Cart/CartSummary',
  component: CartSummary,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CartSummary>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    subtotal: 15600,
    total: 15600,
    itemCount: 3,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}

export const WithDelivery: Story = {
  args: {
    subtotal: 8500,
    delivery: 1500,
    total: 10000,
    itemCount: 2,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}

export const WithDiscount: Story = {
  args: {
    subtotal: 20000,
    discount: 4000,
    total: 16000,
    itemCount: 4,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}

export const WithDiscountAndDelivery: Story = {
  args: {
    subtotal: 7500,
    delivery: 1500,
    discount: 750,
    total: 8250,
    itemCount: 2,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}

export const SingleItem: Story = {
  args: {
    subtotal: 4600,
    delivery: 1500,
    total: 6100,
    itemCount: 1,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}

export const EmptyCart: Story = {
  args: {
    subtotal: 0,
    total: 0,
    itemCount: 0,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}

export const Loading: Story = {
  args: {
    subtotal: 15600,
    total: 15600,
    itemCount: 3,
    loading: true,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}

export const NearFreeDelivery: Story = {
  args: {
    subtotal: 8500,
    total: 8500,
    itemCount: 2,
    onCheckout: () => console.log('Proceed to checkout'),
    onContinueShopping: () => console.log('Continue shopping'),
  },
}