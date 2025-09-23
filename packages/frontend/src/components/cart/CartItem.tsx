import React from 'react'
import { Button } from '../ui/Button'
import { QuantitySelector } from '../ui/QuantitySelector'
import { formatPrice } from '../../lib/utils'

export interface CartItem {
  id: string
  productId: string
  name: string
  image: string
  size: string
  sweetener?: string
  price: number
  quantity: number
  maxQuantity?: number
}

export interface CartItemProps {
  item: CartItem
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemove: (id: string) => void
  compact?: boolean
}

export function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  compact = false,
}: CartItemProps) {
  const totalPrice = item.price * item.quantity

  const handleQuantityChange = (newQuantity: number) => {
    onUpdateQuantity(item.id, newQuantity)
  }

  const handleRemove = () => {
    onRemove(item.id)
  }

  return (
    <div className="flex items-start space-x-4 py-4 border-b border-gray-200 last:border-b-0">
      {/* Product Image */}
      <div className={`${compact ? 'w-12 h-12' : 'w-16 h-16'} flex-shrink-0`}>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-md bg-gray-100"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className={`${compact ? 'text-sm' : 'text-base'} font-medium text-gray-900 truncate`}>
              {item.name}
            </h3>
            <div className="mt-1 space-y-1">
              <p className="text-sm text-gray-500">Size: {item.size}</p>
              {item.sweetener && (
                <p className="text-sm text-gray-500">Sweetener: {item.sweetener}</p>
              )}
              <p className={`${compact ? 'text-sm' : 'text-base'} font-semibold text-green-600`}>
                {formatPrice(item.price)} each
              </p>
            </div>
          </div>

          {/* Price and Remove */}
          <div className="text-right ml-4">
            <p className={`${compact ? 'text-base' : 'text-lg'} font-bold text-gray-900`}>
              {formatPrice(totalPrice)}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              className="mt-1 text-red-600 hover:text-red-700 hover:bg-red-50 p-1 h-auto"
            >
              Remove
            </Button>
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="mt-3 flex items-center justify-between">
          <QuantitySelector
            value={item.quantity}
            onChange={handleQuantityChange}
            min={1}
            max={item.maxQuantity || 99}
            size={compact ? 'sm' : 'md'}
          />

          {item.quantity > 1 && (
            <span className="text-sm text-gray-500">
              {item.quantity} × {formatPrice(item.price)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}