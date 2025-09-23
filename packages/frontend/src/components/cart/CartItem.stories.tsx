import type { Meta, StoryObj } from '@storybook/react'
import { CartItem } from './CartItem'
import type { CartItem as CartItemType } from './CartItem'

const meta = {
  title: 'Cart/CartItem',
  component: CartItem,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CartItem>

export default meta
type Story = StoryObj<typeof meta>

const parfaitItem: CartItemType = {
  id: 'cart-1',
  productId: 'parfait-1',
  name: 'Greek Yogurt Parfait',
  image: '/images/parfait-medium.jpg',
  size: '350ml - Medium Cup',
  sweetener: 'Honey (+₦500)',
  price: 5100, // 4600 + 500 for honey
  quantity: 2,
  maxQuantity: 10,
}

const granolaItem: CartItemType = {
  id: 'cart-2',
  productId: 'granola-1',
  name: 'Premium Granola',
  image: '/images/granola-500g.jpg',
  size: '500g',
  price: 7500,
  quantity: 1,
  maxQuantity: 5,
}

const bananaBreadItem: CartItemType = {
  id: 'cart-3',
  productId: 'bread-1',
  name: 'Classic Banana Bread',
  image: '/images/banana-bread-classic.jpg',
  size: 'Regular Loaf',
  price: 5000,
  quantity: 3,
  maxQuantity: 20,
}

export const Parfait: Story = {
  args: {
    item: parfaitItem,
    onUpdateQuantity: (id, quantity) => {
      console.log('Update quantity:', id, quantity)
    },
    onRemove: (id) => {
      console.log('Remove item:', id)
    },
  },
}

export const Granola: Story = {
  args: {
    item: granolaItem,
    onUpdateQuantity: (id, quantity) => {
      console.log('Update quantity:', id, quantity)
    },
    onRemove: (id) => {
      console.log('Remove item:', id)
    },
  },
}

export const Compact: Story = {
  args: {
    item: bananaBreadItem,
    compact: true,
    onUpdateQuantity: (id, quantity) => {
      console.log('Update quantity:', id, quantity)
    },
    onRemove: (id) => {
      console.log('Remove item:', id)
    },
  },
}

export const CartList: Story = {
  render: () => (
    <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg">
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Shopping Cart</h2>
        <div>
          <CartItem
            item={parfaitItem}
            onUpdateQuantity={(id, quantity) => console.log('Update:', id, quantity)}
            onRemove={(id) => console.log('Remove:', id)}
          />
          <CartItem
            item={granolaItem}
            onUpdateQuantity={(id, quantity) => console.log('Update:', id, quantity)}
            onRemove={(id) => console.log('Remove:', id)}
          />
          <CartItem
            item={bananaBreadItem}
            onUpdateQuantity={(id, quantity) => console.log('Update:', id, quantity)}
            onRemove={(id) => console.log('Remove:', id)}
          />
        </div>
      </div>
    </div>
  ),
}