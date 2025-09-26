import React, { useState } from 'react';
import { useProductStore, useCartStore } from '../stores';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';

const Products: React.FC = () => {
  const {
    getFilteredProducts,
    getAvailableCategories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useProductStore();
  const { addItem } = useCartStore();

  const filteredProducts = getFilteredProducts();
  const categories = getAvailableCategories();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleAddToCart = (productId: string, variantId?: string, sweetenerId?: string) => {
    const product = useProductStore.getState().getProduct(productId);
    if (product) {
      addItem({
        id: `${productId}-${variantId || 'default'}`,
        name: product.name,
        price: product.price,
        image: product.image,
        selectedSize: variantId || product.sizes?.[0],
        selectedSweetener: sweetenerId,
      });
    }
  };

  const handleQuickView = (productId: string) => {
    window.location.href = `/products/${productId}`;
  };

  return (
    <div className="container-max py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
        <p className="text-lg text-gray-600">
          Discover our full range of healthy and delicious products
        </p>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-md">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Search Products
            </label>
            <input
              id="search"
              type="text"
              placeholder="Search by name, category, or ingredients..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lemon-green focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <div className="flex-1 max-w-xs">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              id="category"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lemon-green focus:border-transparent"
              value={selectedCategory || ''}
              onChange={(e) => setSelectedCategory(e.target.value || null)}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">View:</span>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 text-sm font-medium ${
                  viewMode === 'grid'
                    ? 'bg-lemon-green text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 text-sm font-medium ${
                  viewMode === 'list'
                    ? 'bg-lemon-green text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {(selectedCategory || searchQuery) && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm font-medium text-gray-700">Active filters:</span>
            {selectedCategory && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-lemon-green text-white text-sm rounded-full">
                Category: {selectedCategory}
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="hover:bg-white hover:bg-opacity-20 rounded-full p-0.5"
                >
                  ×
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-orange text-white text-sm rounded-full">
                Search: "{searchQuery}"
                <button
                  onClick={() => setSearchQuery('')}
                  className="hover:bg-white hover:bg-opacity-20 rounded-full p-0.5"
                >
                  ×
                </button>
              </span>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
              }}
            >
              Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredProducts.length} of {useProductStore.getState().products.length} products
        </p>
      </div>

      {/* Products Grid/List */}
      {filteredProducts.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-6'
          }
        >
          {filteredProducts.map((product) => (
            <div key={product.id} className={viewMode === 'list' ? 'max-w-4xl' : ''}>
              <ProductCard
                product={{
                  id: product.id,
                  name: product.name,
                  description: product.description,
                  image: product.image,
                  category: product.category.toLowerCase(),
                  inStock: product.inStock,
                  isNew: product.featured,
                  isOrganic: product.tags?.includes('organic'),
                  variants: product.sizes?.map((size, index) => ({
                    id: `${product.id}-${index}`,
                    size: size,
                    price: product.price,
                  })) || [{ id: `${product.id}-0`, size: 'Standard', price: product.price }],
                  sweetenerOptions: product.sweetenerOptions?.map((option, index) => ({
                    id: `sweetener-${index}`,
                    name: option,
                    additionalCost: 0,
                  })),
                }}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or search terms to find what you're looking for.
            </p>
            <Button
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
              }}
            >
              Clear all filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;