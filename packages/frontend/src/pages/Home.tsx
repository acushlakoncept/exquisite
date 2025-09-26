import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_COLORS } from '@exquisite/shared';
import { useProductStore, useCartStore } from '../stores';
import { ProductCard } from '../components/product/ProductCard';

const Home: React.FC = () => {
  const { getFeaturedProducts } = useProductStore();
  const { addItem } = useCartStore();

  const featuredProducts = getFeaturedProducts().slice(0, 6); // Show first 6 featured products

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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-lemon-green to-exquisite-orange text-white">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Healthy Food
                <span className="block text-exquisite-milky">
                  Delivered Fresh
                </span>
              </h1>
              <p className="text-xl text-exquisite-milky">
                Exquisite Edibles brings you wholesome, homemade, and thoughtfully 
                prepared foods that support balanced living. From granola to Greek yogurt, 
                we're your trusted companion on your wellness journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="btn-primary bg-white text-lemon-green hover:bg-exquisite-milky text-center"
                >
                  Shop Now
                </Link>
                <Link
                  to="/about"
                  className="btn-outline border-white text-white hover:bg-white hover:text-lemon-green text-center"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-white/10 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div 
                    className="w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold"
                    style={{ backgroundColor: BRAND_COLORS.exquisiteMilky, color: BRAND_COLORS.lemonGreen }}
                  >
                    E
                  </div>
                  <p className="text-exquisite-milky">Fresh & Healthy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Exquisite Edibles?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to providing the highest quality, health-focused foods 
              that nourish your body and delight your taste buds.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl"
                style={{ backgroundColor: BRAND_COLORS.lemonGreen }}
              >
                🌱
              </div>
              <h3 className="text-xl font-semibold mb-2">Natural Ingredients</h3>
              <p className="text-gray-600">
                All our products are made with natural, wholesome ingredients 
                and no hidden additives.
              </p>
            </div>
            
            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl"
                style={{ backgroundColor: BRAND_COLORS.exquisiteOrange }}
              >
                🏠
              </div>
              <h3 className="text-xl font-semibold mb-2">Homemade Quality</h3>
              <p className="text-gray-600">
                Each product is carefully crafted with love and attention 
                to detail, just like homemade.
              </p>
            </div>
            
            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl"
                style={{ backgroundColor: BRAND_COLORS.exquisiteBrown }}
              >
                🚚
              </div>
              <h3 className="text-xl font-semibold mb-2">Fresh Delivery</h3>
              <p className="text-gray-600">
                We deliver fresh products directly to your doorstep 
                in Uyo and surrounding areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600">
              Discover our most popular health-focused products
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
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
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="btn-primary text-lg px-8 py-3"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-lemon-green text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Start Your Healthy Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers who trust Exquisite Edibles 
            for their daily nutrition needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="btn-primary bg-white text-lemon-green hover:bg-exquisite-milky"
            >
              Get Started
            </Link>
            <Link
              to="/contact"
              className="btn-outline border-white text-white hover:bg-white hover:text-lemon-green"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
