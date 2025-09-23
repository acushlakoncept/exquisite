import type { Meta, StoryObj } from '@storybook/react'
import { ProductCard } from './ProductCard'
import type { Product } from './ProductCard'

const meta = {
  title: 'Product/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProductCard>

export default meta
type Story = StoryObj<typeof meta>

const parfaitProduct: Product = {
  id: '1',
  name: 'Greek Yogurt Parfait',
  description: 'Creamy Greek yogurt layered with fresh granola and seasonal fruits. Made with natural ingredients for the perfect healthy snack.',
  image: '/images/parfait-medium.jpg',
  category: 'parfait',
  inStock: true,
  isNew: true,
  variants: [
    { id: '1-1', size: '200ml', price: 3500, description: 'Small Cup' },
    { id: '1-2', size: '350ml', price: 4600, description: 'Medium Cup' },
    { id: '1-3', size: '500ml', price: 5800, description: 'Large Cup' },
    { id: '1-4', size: '1L', price: 11500, description: 'Big Bowl' },
  ],
  sweetenerOptions: [
    { id: 'sugar', name: 'Sugar (Default)', additionalCost: 0 },
    { id: 'honey', name: 'Honey', additionalCost: 500 },
    { id: 'date-syrup', name: 'Date Syrup', additionalCost: 500 },
  ],
}

const granolaProduct: Product = {
  id: '2',
  name: 'Premium Granola',
  description: 'Handcrafted granola with oats, almonds, cashews, chia seeds, raisins, and coconut flakes.',
  image: '/images/granola-500g.jpg',
  category: 'granola',
  inStock: true,
  isOrganic: true,
  variants: [
    { id: '2-1', size: '250g', price: 4000 },
    { id: '2-2', size: '500g', price: 7500 },
    { id: '2-3', size: '1kg', price: 15000 },
  ],
}

const outOfStockProduct: Product = {
  id: '3',
  name: 'Classic Banana Bread',
  description: 'Fresh homemade banana bread made with ripe bananas and natural ingredients.',
  image: '/images/banana-bread-classic.jpg',
  category: 'bread',
  inStock: false,
  variants: [
    { id: '3-1', size: 'Small Loaf', price: 2600 },
    { id: '3-2', size: 'Regular Loaf', price: 5000 },
  ],
}

export const Parfait: Story = {
  args: {
    product: parfaitProduct,
    onAddToCart: (productId, variantId, sweetenerId) => {
      console.log('Add to cart:', { productId, variantId, sweetenerId })
    },
    onQuickView: (productId) => {
      console.log('Quick view:', productId)
    },
  },
}

export const Granola: Story = {
  args: {
    product: granolaProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const OutOfStock: Story = {
  args: {
    product: outOfStockProduct,
  },
}

export const Compact: Story = {
  args: {
    product: parfaitProduct,
    compact: true,
  },
}

export const ProductGrid: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <ProductCard product={parfaitProduct} />
      <ProductCard product={granolaProduct} />
      <ProductCard product={outOfStockProduct} />
    </div>
  ),
}