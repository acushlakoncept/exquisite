// Main App component for Exquisite Edibles
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Product, formatCurrency } from '@exquisite/shared';

const App: React.FC = () => {
  const sampleProduct: Product = {
    id: '1',
    name: 'Classic Granola',
    description: 'Delicious homemade granola with oats, nuts, and honey',
    price: 4000,
    currency: 'NGN',
    category: 'granola',
    images: ['/images/granola.jpg'],
    inStock: true,
    stockQuantity: 50,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-green-600">
              Exquisite Edibles
            </h1>
            <nav className="space-x-4">
              <a href="/" className="text-gray-600 hover:text-green-600">
                Home
              </a>
              <a href="/products" className="text-gray-600 hover:text-green-600">
                Products
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route 
            path="/" 
            element={
              <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Welcome to Exquisite Edibles
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Health-focused food brand committed to providing wholesome, 
                  homemade, and thoughtfully prepared foods.
                </p>
                
                <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
                  <h3 className="text-xl font-semibold mb-2">
                    {sampleProduct.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {sampleProduct.description}
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    {formatCurrency(sampleProduct.price)}
                  </p>
                </div>
              </div>
            } 
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;
