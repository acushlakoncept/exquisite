import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProductStore, useCartStore, useToastStore } from '../stores';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProduct } = useProductStore();
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();

  const product = id ? getProduct(id) : null;
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedSweetener, setSelectedSweetener] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || '');
      setSelectedSweetener(product.sweetenerOptions?.[0] || '');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="container-max py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
        <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
        <Link to="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  const images = product.images || [product.image];

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${selectedSize}-${selectedSweetener}`,
      name: product.name,
      price: product.price,
      image: product.image,
      selectedSize,
      selectedSweetener,
    });

    // Show success toast
    addToast({
      type: 'success',
      title: 'Added to cart!',
      message: `${quantity} ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="container-max py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm">
          <li><Link to="/" className="text-gray-500 hover:text-lemon-green">Home</Link></li>
          <li className="text-gray-400">/</li>
          <li><Link to="/products" className="text-gray-500 hover:text-lemon-green">Products</Link></li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-900 font-medium">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
            <img
              src={images[selectedImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Gallery */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square overflow-hidden rounded-lg border-2 ${
                    selectedImageIndex === index
                      ? 'border-lemon-green'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{product.category}</Badge>
              {product.featured && <Badge variant="success">Featured</Badge>}
              {product.tags?.includes('organic') && <Badge variant="outline">Organic</Badge>}
              {!product.inStock && <Badge variant="destructive">Out of Stock</Badge>}
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <p className="text-lg text-gray-600 mb-6">{product.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-gray-900">₦{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-500 line-through">₦{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
          </div>

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Size</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`p-3 text-sm font-medium border rounded-lg transition-colors ${
                      selectedSize === size
                        ? 'border-lemon-green bg-lemon-green text-white'
                        : 'border-gray-300 hover:border-lemon-green'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sweetener Options */}
          {product.sweetenerOptions && product.sweetenerOptions.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Sweetener</h3>
              <div className="space-y-2">
                {product.sweetenerOptions.map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="radio"
                      name="sweetener"
                      value={option}
                      checked={selectedSweetener === option}
                      onChange={(e) => setSelectedSweetener(e.target.value)}
                      className="mr-3 text-lemon-green"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                -
              </button>
              <span className="text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="space-y-4">
            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full"
              size="lg"
            >
              {product.inStock ? `Add to Cart - ₦${(product.price * quantity).toLocaleString()}` : 'Out of Stock'}
            </Button>
            <Button variant="outline" className="w-full" size="lg">
              Add to Wishlist
            </Button>
          </div>

          {/* Product Details */}
          <div className="border-t pt-6 space-y-6">
            {product.ingredients && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Ingredients</h3>
                <p className="text-gray-600">{product.ingredients.join(', ')}</p>
              </div>
            )}

            {product.nutritionalInfo && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Nutritional Information (per serving)</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {product.nutritionalInfo.calories && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Calories:</span>
                      <span className="font-medium">{product.nutritionalInfo.calories}</span>
                    </div>
                  )}
                  {product.nutritionalInfo.protein && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Protein:</span>
                      <span className="font-medium">{product.nutritionalInfo.protein}g</span>
                    </div>
                  )}
                  {product.nutritionalInfo.carbs && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Carbs:</span>
                      <span className="font-medium">{product.nutritionalInfo.carbs}g</span>
                    </div>
                  )}
                  {product.nutritionalInfo.fat && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fat:</span>
                      <span className="font-medium">{product.nutritionalInfo.fat}g</span>
                    </div>
                  )}
                  {product.nutritionalInfo.sugar && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sugar:</span>
                      <span className="font-medium">{product.nutritionalInfo.sugar}g</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Category</h3>
              <p className="text-gray-600">{product.category}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;