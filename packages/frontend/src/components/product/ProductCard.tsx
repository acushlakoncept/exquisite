import React from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { formatPrice } from '../../lib/utils'

export interface ProductVariant {
  id: string
  size: string
  price: number
  description?: string
}

export interface SweetenerOption {
  id: string
  name: string
  additionalCost: number
}

export interface Product {
  id: string
  name: string
  description: string
  image: string
  category: string
  variants: ProductVariant[]
  sweetenerOptions?: SweetenerOption[]
  inStock: boolean
  isNew?: boolean
  isOrganic?: boolean
}

export interface ProductCardProps {
  product: Product
  onAddToCart?: (productId: string, variantId: string, sweetenerId?: string) => void
  onQuickView?: (productId: string) => void
  compact?: boolean
}

export function ProductCard({
  product,
  onAddToCart,
  onQuickView,
  compact = false,
}: ProductCardProps) {
  const defaultVariant = product.variants[0]
  const [selectedVariant, setSelectedVariant] = React.useState(defaultVariant)
  const [selectedSweetener, setSelectedSweetener] = React.useState(
    product.sweetenerOptions?.[0]
  )

  const totalPrice = selectedVariant.price + (selectedSweetener?.additionalCost || 0)

  const handleAddToCart = () => {
    onAddToCart?.(product.id, selectedVariant.id, selectedSweetener?.id)
  }

  const handleQuickView = () => {
    onQuickView?.(product.id)
  }

  return (
    <Card className="w-full max-w-sm mx-auto hover:shadow-lg transition-shadow">
      <CardHeader className={compact ? 'p-4' : 'p-6'}>
        <div className="aspect-square relative bg-gray-100 rounded-lg mb-4 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {!product.inStock && <Badge variant="error" size="sm">Out of Stock</Badge>}
            {product.isNew && <Badge variant="info" size="sm">New</Badge>}
            {product.isOrganic && <Badge variant="success" size="sm">Organic</Badge>}
          </div>
        </div>
        <CardTitle className={compact ? 'text-lg' : 'text-xl'}>{product.name}</CardTitle>
        {!compact && (
          <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
        )}
      </CardHeader>

      <CardContent className={compact ? 'p-4 pt-0' : 'p-6 pt-0'}>
        <div className="space-y-4">
          {/* Price Display */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-green-600">
              {formatPrice(totalPrice)}
            </span>
            <span className="text-sm text-gray-500">{selectedVariant.size}</span>
          </div>

          {/* Variant Selection */}
          {product.variants.length > 1 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Size
              </label>
              <select
                value={selectedVariant.id}
                onChange={(e) =>
                  setSelectedVariant(
                    product.variants.find((v) => v.id === e.target.value) || defaultVariant
                  )
                }
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              >
                {product.variants.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {variant.size} - {formatPrice(variant.price)}
                    {variant.description && ` (${variant.description})`}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Sweetener Options */}
          {product.sweetenerOptions && product.sweetenerOptions.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sweetener
              </label>
              <select
                value={selectedSweetener?.id || ''}
                onChange={(e) =>
                  setSelectedSweetener(
                    product.sweetenerOptions?.find((s) => s.id === e.target.value)
                  )
                }
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              >
                {product.sweetenerOptions.map((sweetener) => (
                  <option key={sweetener.id} value={sweetener.id}>
                    {sweetener.name}
                    {sweetener.additionalCost > 0 &&
                      ` (+${formatPrice(sweetener.additionalCost)})`}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className={`${compact ? 'p-4 pt-0' : 'p-6 pt-0'} flex gap-2`}>
        <Button
          variant="outline"
          size="sm"
          onClick={handleQuickView}
          className="flex-1"
        >
          Quick View
        </Button>
        <Button
          size="sm"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="flex-1"
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </CardFooter>
    </Card>
  )
}