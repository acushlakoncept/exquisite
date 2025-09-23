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

// PARFAIT PRODUCTS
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
    { id: '1-4', size: '550ml', price: 6400, description: 'Small Bowl' },
    { id: '1-5', size: '1L', price: 11500, description: 'Big Bowl' },
    { id: '1-6', size: '4L', price: 50000, description: 'Family Size' },
  ],
  sweetenerOptions: [
    { id: 'sugar', name: 'Sugar (Default)', additionalCost: 0 },
    { id: 'honey', name: 'Honey', additionalCost: 400 },
    { id: 'date-syrup', name: 'Date Syrup', additionalCost: 6000 },
  ],
}

// GRANOLA PRODUCTS
const granolaProduct: Product = {
  id: '2',
  name: 'Premium Granola',
  description: 'Handcrafted granola with oats, almonds, cashews, chia seeds, raisins, and coconut flakes.',
  image: '/images/granola-500g.jpg',
  category: 'granola',
  inStock: true,
  isOrganic: true,
  variants: [
    { id: '2-1', size: '70g', price: 1500 },
    { id: '2-2', size: '250g', price: 4000 },
    { id: '2-3', size: '500g', price: 7500 },
    { id: '2-4', size: '1kg', price: 15000 },
    { id: '2-5', size: '2.2kg', price: 30000 },
  ],
}

// GREEK YOGURT PRODUCTS
const greekYogurtProduct: Product = {
  id: '3',
  name: 'Greek Yogurt',
  description: 'Pure, creamy Greek yogurt made from the finest ingredients. Choose your preferred sweetener or enjoy it unsweetened.',
  image: '/images/greek-yogurt.jpg',
  category: 'yogurt',
  inStock: true,
  isOrganic: true,
  variants: [
    { id: '3-1', size: '250ml', price: 2600 },
    { id: '3-2', size: '500ml', price: 5000 },
    { id: '3-3', size: '1L', price: 8500 },
    { id: '3-4', size: '2L', price: 17000 },
    { id: '3-5', size: '4L', price: 34000 },
  ],
  sweetenerOptions: [
    { id: 'unsweetened', name: 'Unsweetened (Default)', additionalCost: 0 },
    { id: 'sugar', name: 'Sugar', additionalCost: 0 },
    { id: 'honey', name: 'Honey', additionalCost: 200 },
    { id: 'date-syrup', name: 'Date Syrup', additionalCost: 500 },
  ],
}

// YOGURT DRINK PRODUCTS
const yogurtDrinkProduct: Product = {
  id: '4',
  name: 'Yogurt Drink',
  description: 'Refreshing yogurt drink perfect for on-the-go nutrition. Available in multiple sizes with sweetener options.',
  image: '/images/yogurt-drink-kids.jpg',
  category: 'yogurt-drink',
  inStock: true,
  variants: [
    { id: '4-1', size: '250ml', price: 1500 },
    { id: '4-2', size: '500ml', price: 2700 },
    { id: '4-3', size: '1L', price: 5200 },
    { id: '4-4', size: 'Half Dozen (150ml x6)', price: 5500, description: 'Kids Yogurt Drink' },
    { id: '4-5', size: 'Dozen (150ml x12)', price: 11000, description: 'Kids Yogurt Drink' },
  ],
  sweetenerOptions: [
    { id: 'unsweetened', name: 'Unsweetened (Default)', additionalCost: 0 },
    { id: 'sugar', name: 'Sugar', additionalCost: 0 },
    { id: 'honey', name: 'Honey', additionalCost: 200 },
    { id: 'date-syrup', name: 'Date Syrup', additionalCost: 500 },
  ],
}

// FRUIT JUICE PRODUCTS
const watermelonJuiceProduct: Product = {
  id: '5',
  name: 'Watermelon Wonder',
  description: 'Pure undiluted watermelon juice packed with natural sweetness and hydrating properties.',
  image: '/images/juice-variants.jpg',
  category: 'juice',
  inStock: true,
  variants: [
    { id: '5-1', size: '500ml', price: 2000 },
  ],
}

const pineappleJuiceProduct: Product = {
  id: '6',
  name: 'Pineapple Power',
  description: 'Pure undiluted pineapple juice bursting with tropical flavor and vitamin C.',
  image: '/images/juice-pineapple.jpg',
  category: 'juice',
  inStock: true,
  variants: [
    { id: '6-1', size: '500ml', price: 2000 },
  ],
}

const heartBeetJuiceProduct: Product = {
  id: '7',
  name: 'Heart-Beet',
  description: 'Powerful blend of beetroot, pineapple, and apple juice. Great for cardiovascular health and natural energy.',
  image: '/images/juice-variants.jpg',
  category: 'juice',
  inStock: true,
  variants: [
    { id: '7-1', size: '500ml', price: 2500 },
  ],
}

const glowGoodnessProduct: Product = {
  id: '8',
  name: 'Glow Goodness',
  description: 'Carrot and pineapple juice blend rich in beta-carotene for healthy, glowing skin.',
  image: '/images/juice-variants.jpg',
  category: 'juice',
  inStock: true,
  variants: [
    { id: '8-1', size: '500ml', price: 2500 },
  ],
}

const gardenGreensProduct: Product = {
  id: '9',
  name: 'Garden Greens',
  description: 'Nutrient-packed green juice with celery, spinach, cucumber, and pineapple. Perfect for detox and energy.',
  image: '/images/juice-garden-greens.jpg',
  category: 'juice',
  inStock: true,
  variants: [
    { id: '9-1', size: '500ml', price: 2500 },
  ],
}

const sweetDetoxProduct: Product = {
  id: '10',
  name: 'Sweet Detox',
  description: 'Refreshing detox blend of cucumber, lemon, ginger, and pineapple. Perfect for cleansing and hydration.',
  image: '/images/juice-variants.jpg',
  category: 'juice',
  inStock: true,
  variants: [
    { id: '10-1', size: '500ml', price: 2500 },
  ],
}

const gingerShotsProduct: Product = {
  id: '11',
  name: 'Ginger Shots',
  description: 'Powerful immunity booster with ginger, turmeric, orange juice, black pepper, and honey.',
  image: '/images/ginger-shots.jpg',
  category: 'juice',
  inStock: true,
  variants: [
    { id: '11-1', size: '60ml Shot', price: 1500 },
  ],
}

// BANANA BREAD PRODUCTS
const bananaBreadProduct: Product = {
  id: '12',
  name: 'Classic Banana Bread',
  description: 'Fresh homemade banana bread made with ripe bananas and natural ingredients.',
  image: '/images/banana-bread-classic.jpg',
  category: 'bread',
  inStock: false,
  variants: [
    { id: '12-1', size: 'Small Loaf', price: 2600 },
    { id: '12-2', size: 'Regular Loaf', price: 5000 },
  ],
}

// PURE HONEY PRODUCTS
const pureHoneyProduct: Product = {
  id: '13',
  name: 'Pure Honey',
  description: 'Raw, unprocessed honey sourced from local beekeepers. Perfect natural sweetener for all your needs.',
  image: '/images/honey.jpg',
  category: 'sweetener',
  inStock: true,
  isOrganic: true,
  variants: [
    { id: '13-1', size: '250ml', price: 2800 },
    { id: '13-2', size: '500ml', price: 5500 },
    { id: '13-3', size: '1L', price: 10500 },
  ],
}

// DATE SYRUP PRODUCTS
const dateSyrupProduct: Product = {
  id: '14',
  name: 'Date Syrup',
  description: 'Natural date syrup made from premium dates. A healthy alternative to refined sugar with rich, caramel-like flavor.',
  image: '/images/date-syrup.jpg',
  category: 'sweetener',
  inStock: true,
  isOrganic: true,
  variants: [
    { id: '14-1', size: '30ml', price: 1500 },
    { id: '14-2', size: '250ml', price: 6000 },
    { id: '14-3', size: '1L', price: 16000 },
  ],
}

// CHICKEN SALAD PRODUCTS
const chickenSaladProduct: Product = {
  id: '15',
  name: 'Chicken Salad',
  description: 'Fresh, healthy chicken salad with crisp vegetables and our signature dressing. Add extra toppings as desired.',
  image: '/images/chicken-salad.jpg',
  category: 'salad',
  inStock: true,
  variants: [
    { id: '15-1', size: '500ml Plate', price: 3500 },
    { id: '15-2', size: '1L Plate', price: 6000 },
  ],
}

// TRAIL MIX PRODUCTS
const trailMixProduct: Product = {
  id: '16',
  name: 'Trail Mix',
  description: 'Premium trail mix with almonds, cashews, walnuts, raisins, and various seeds including sesame, chia, flax, sunflower, and pumpkin seeds, plus coconut flakes.',
  image: '/images/trail-mix.jpg',
  category: 'snack',
  inStock: true,
  isOrganic: true,
  variants: [
    { id: '16-1', size: '170g', price: 4300 },
    { id: '16-2', size: '350g', price: 8500 },
  ],
}

// COCONUT SHAVINGS PRODUCTS
const coconutShavingsProduct: Product = {
  id: '17',
  name: 'Coconut Shavings',
  description: 'Freshly grated coconut shavings perfect for baking, cooking, or enjoying as a healthy snack.',
  image: '/images/honey.jpg', // Placeholder - no specific image available
  category: 'ingredient',
  inStock: true,
  isOrganic: true,
  variants: [
    { id: '17-1', size: '150g', price: 2500 },
  ],
}

// STORY EXPORTS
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

export const GreekYogurt: Story = {
  args: {
    product: greekYogurtProduct,
    onAddToCart: (productId, variantId, sweetenerId) => {
      console.log('Add to cart:', { productId, variantId, sweetenerId })
    },
  },
}

export const YogurtDrink: Story = {
  args: {
    product: yogurtDrinkProduct,
    onAddToCart: (productId, variantId, sweetenerId) => {
      console.log('Add to cart:', { productId, variantId, sweetenerId })
    },
  },
}

export const WatermelonJuice: Story = {
  args: {
    product: watermelonJuiceProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const PineappleJuice: Story = {
  args: {
    product: pineappleJuiceProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const HeartBeetJuice: Story = {
  args: {
    product: heartBeetJuiceProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const GlowGoodness: Story = {
  args: {
    product: glowGoodnessProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const GardenGreens: Story = {
  args: {
    product: gardenGreensProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const SweetDetox: Story = {
  args: {
    product: sweetDetoxProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const GingerShots: Story = {
  args: {
    product: gingerShotsProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const BananaBread: Story = {
  args: {
    product: bananaBreadProduct,
  },
}

export const PureHoney: Story = {
  args: {
    product: pureHoneyProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const DateSyrup: Story = {
  args: {
    product: dateSyrupProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const ChickenSalad: Story = {
  args: {
    product: chickenSaladProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const TrailMix: Story = {
  args: {
    product: trailMixProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const CoconutShavings: Story = {
  args: {
    product: coconutShavingsProduct,
    onAddToCart: (productId, variantId) => {
      console.log('Add to cart:', { productId, variantId })
    },
  },
}

export const Compact: Story = {
  args: {
    product: parfaitProduct,
    compact: true,
  },
}

export const JuiceCollection: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <ProductCard product={watermelonJuiceProduct} />
      <ProductCard product={pineappleJuiceProduct} />
      <ProductCard product={heartBeetJuiceProduct} />
      <ProductCard product={glowGoodnessProduct} />
      <ProductCard product={gardenGreensProduct} />
      <ProductCard product={sweetDetoxProduct} />
      <ProductCard product={gingerShotsProduct} />
    </div>
  ),
}

export const YogurtCollection: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <ProductCard product={parfaitProduct} />
      <ProductCard product={greekYogurtProduct} />
      <ProductCard product={yogurtDrinkProduct} />
    </div>
  ),
}

export const SweetenerCollection: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <ProductCard product={pureHoneyProduct} />
      <ProductCard product={dateSyrupProduct} />
    </div>
  ),
}

export const CompleteProductCatalog: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <ProductCard product={parfaitProduct} compact />
      <ProductCard product={granolaProduct} compact />
      <ProductCard product={greekYogurtProduct} compact />
      <ProductCard product={yogurtDrinkProduct} compact />
      <ProductCard product={watermelonJuiceProduct} compact />
      <ProductCard product={pineappleJuiceProduct} compact />
      <ProductCard product={heartBeetJuiceProduct} compact />
      <ProductCard product={gardenGreensProduct} compact />
      <ProductCard product={gingerShotsProduct} compact />
      <ProductCard product={bananaBreadProduct} compact />
      <ProductCard product={pureHoneyProduct} compact />
      <ProductCard product={dateSyrupProduct} compact />
      <ProductCard product={chickenSaladProduct} compact />
      <ProductCard product={trailMixProduct} compact />
      <ProductCard product={coconutShavingsProduct} compact />
    </div>
  ),
}