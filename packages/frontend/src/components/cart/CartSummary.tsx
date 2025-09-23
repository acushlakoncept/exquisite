import React from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/Card'
import { formatPrice } from '../../lib/utils'

export interface CartSummaryProps {
  subtotal: number
  delivery?: number
  discount?: number
  total: number
  itemCount: number
  onCheckout?: () => void
  onContinueShopping?: () => void
  loading?: boolean
  className?: string
}

export function CartSummary({
  subtotal,
  delivery = 0,
  discount = 0,
  total,
  itemCount,
  onCheckout,
  onContinueShopping,
  loading = false,
  className,
}: CartSummaryProps) {
  const hasDelivery = delivery > 0
  const hasDiscount = discount > 0

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg">
          Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Subtotal */}
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>

        {/* Delivery */}
        {hasDelivery && (
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Delivery</span>
            <span className="font-medium">{formatPrice(delivery)}</span>
          </div>
        )}

        {!hasDelivery && subtotal > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Delivery</span>
            <span className="font-medium text-green-600">Free</span>
          </div>
        )}

        {/* Discount */}
        {hasDiscount && (
          <div className="flex items-center justify-between text-green-600">
            <span>Discount</span>
            <span className="font-medium">-{formatPrice(discount)}</span>
          </div>
        )}

        {/* Divider */}
        <hr className="border-gray-200" />

        {/* Total */}
        <div className="flex items-center justify-between text-lg font-semibold">
          <span>Total</span>
          <span className="text-green-600">{formatPrice(total)}</span>
        </div>

        {/* Savings indicator */}
        {hasDiscount && (
          <p className="text-sm text-green-600 text-center">
            You saved {formatPrice(discount)}!
          </p>
        )}

        {/* Free delivery threshold */}
        {!hasDelivery && subtotal < 10000 && subtotal > 0 && (
          <p className="text-sm text-gray-500 text-center">
            Add {formatPrice(10000 - subtotal)} more for free delivery
          </p>
        )}
      </CardContent>

      <CardFooter className="flex flex-col space-y-3">
        <Button
          onClick={onCheckout}
          disabled={itemCount === 0 || loading}
          loading={loading}
          className="w-full"
          size="lg"
        >
          {loading ? 'Processing...' : 'Proceed to Checkout'}
        </Button>

        <Button
          variant="outline"
          onClick={onContinueShopping}
          className="w-full"
        >
          Continue Shopping
        </Button>
      </CardFooter>
    </Card>
  )
}