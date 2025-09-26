import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../stores';
import { Button } from '../components/ui/Button';

const CartItem: React.FC<{
  item: {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
    selectedSize?: string;
    selectedSweetener?: string;
  };
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}> = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex items-center gap-4 py-6 border-b border-gray-200 last:border-b-0">
      {/* Product Image */}
      <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-gray-900 truncate">{item.name}</h3>
        <div className="mt-1 space-y-1">
          {item.selectedSize && (
            <p className="text-sm text-gray-600">Size: {item.selectedSize}</p>
          )}
          {item.selectedSweetener && (
            <p className="text-sm text-gray-600">Sweetener: {item.selectedSweetener}</p>
          )}
        </div>
        <p className="mt-2 text-lg font-bold text-gray-900">₦{item.price.toLocaleString()}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600"
        >
          -
        </button>
        <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600"
        >
          +
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
        aria-label="Remove item"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
};

const CartSummary: React.FC<{
  totalItems: number;
  totalPrice: number;
  onCheckout: () => void;
}> = ({ totalItems, totalPrice, onCheckout }) => {
  const deliveryFee = totalPrice > 10000 ? 0 : 2000; // Free delivery over ₦10,000
  const finalTotal = totalPrice + deliveryFee;

  return (
    <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Items ({totalItems})</span>
          <span>₦{totalPrice.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Delivery</span>
          <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : ''}>
            {deliveryFee === 0 ? 'FREE' : `₦${deliveryFee.toLocaleString()}`}
          </span>
        </div>

        {deliveryFee === 0 && (
          <p className="text-sm text-green-600">🎉 You got free delivery!</p>
        )}

        {totalPrice < 10000 && deliveryFee > 0 && (
          <p className="text-sm text-gray-500">
            Add ₦{(10000 - totalPrice).toLocaleString()} more for free delivery
          </p>
        )}

        <div className="border-t pt-3">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>₦{finalTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <Button onClick={onCheckout} className="w-full" size="lg">
        Proceed to Checkout
      </Button>

      <div className="mt-4 text-center">
        <Link to="/products" className="text-lemon-green hover:text-lemon-green-dark font-medium">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

const Cart: React.FC = () => {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCartStore();

  const handleUpdateQuantity = (id: string, quantity: number) => {
    updateQuantity(id, quantity);
  };

  const handleRemoveItem = (id: string) => {
    removeItem(id);
  };

  const handleClearCart = () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  };

  const handleCheckout = () => {
    alert('Checkout functionality will be implemented in a future update!');
  };

  if (items.length === 0) {
    return (
      <div className="container-max py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any delicious items to your cart yet.
          </p>
          <Link to="/products">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-max py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-600 mt-2">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <Button variant="outline" onClick={handleClearCart}>
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Items in your cart</h2>
            <div className="space-y-0">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemoveItem}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <CartSummary
            totalItems={totalItems}
            totalPrice={totalPrice}
            onCheckout={handleCheckout}
          />
        </div>
      </div>

      {/* Related Products Section */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-gray-900 mb-8">You might also like</h3>
        <div className="text-center py-8 text-gray-500">
          <p>Related products will be shown here in a future update.</p>
          <Link to="/products" className="text-lemon-green hover:text-lemon-green-dark font-medium">
            Browse all products →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;