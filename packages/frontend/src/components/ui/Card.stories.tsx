import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './Card'
import { Button } from './Button'

const meta = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Greek Yogurt</CardTitle>
        <CardDescription>Healthy and delicious homemade yogurt</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Made with natural ingredients, perfect for a healthy lifestyle.</p>
      </CardContent>
      <CardFooter>
        <Button>Add to Cart</Button>
      </CardFooter>
    </Card>
  ),
}

export const Outlined: Story = {
  render: () => (
    <Card variant="outlined" className="w-[350px]">
      <CardHeader>
        <CardTitle>Granola Mix</CardTitle>
        <CardDescription>Crunchy and nutritious</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Contains oats, almonds, cashews, chia seeds, and coconut flakes.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Learn More</Button>
      </CardFooter>
    </Card>
  ),
}

export const Elevated: Story = {
  render: () => (
    <Card variant="elevated" className="w-[350px]">
      <CardHeader>
        <CardTitle>Special Offer</CardTitle>
        <CardDescription>Limited time promotion</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Get 20% off on all parfait sizes this week!</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Shop Now</Button>
      </CardFooter>
    </Card>
  ),
}

export const ProductCard: Story = {
  render: () => (
    <Card className="w-[300px]">
      <CardHeader>
        <CardTitle className="text-lg">Parfait - Medium Cup</CardTitle>
        <CardDescription>350ml serving</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-2xl font-bold text-green-600">₦4,600</p>
          <p className="text-sm text-gray-600">
            Sweetener options: Sugar, Honey (+₦500), Date Syrup (+₦500)
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button size="sm" variant="outline">
          Quick View
        </Button>
        <Button size="sm">Add to Cart</Button>
      </CardFooter>
    </Card>
  ),
}