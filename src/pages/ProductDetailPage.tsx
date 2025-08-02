import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, TruckIcon, RotateCcw, Shield } from 'lucide-react';
import { products } from '../data/products';
import { ProductGrid } from '../components/ProductGrid';
import { useShop } from '../context/ShopContext';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, addToWishlist, isInWishlist } = useShop();
  
  const product = products.find(p => p.id === id);
  
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [currentImage, setCurrentImage] = useState('');

  // Get related products (same category, excluding current)
  const relatedProducts = product 
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes[1]); // Default to a middle size
      setCurrentImage(product.images[0]);
      
      // Scroll to top when product changes
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <p className="mt-4">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="mt-6 inline-block bg-gray-900 text-white px-6 py-2 rounded-sm">
          Return to Home
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/category/${product.category.toLowerCase()}`} className="text-gray-600 hover:text-gray-900">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded overflow-hidden">
            <img 
              src={currentImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image) => (
              <button 
                key={image} 
                className={`aspect-square border-2 rounded overflow-hidden ${currentImage === image ? 'border-gray-900' : 'border-gray-200'}`}
                onClick={() => setCurrentImage(image)}
              >
                <img 
                  src={image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-2xl font-bold text-gray-900 mb-6">${product.price.toFixed(2)}</p>
          
          {/* Color selection */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Color: {selectedColor}</h3>
            <div className="flex space-x-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full border ${selectedColor === color ? 'ring-2 ring-offset-2 ring-gray-900' : 'border-gray-300'}`}
                  style={{ 
                    backgroundColor: 
                      color === 'White' ? '#ffffff' : 
                      color === 'Black' ? '#000000' : 
                      color === 'Navy' ? '#0a192f' : 
                      color === 'Gray' ? '#6b7280' : 
                      color === 'Blue' ? '#3b82f6' : 
                      color === 'Camel' ? '#d17f46' : 
                      color === 'Burgundy' ? '#7f1d1d' : 
                      color === 'Forest Green' ? '#064e3b' : 
                      color === 'Tan' ? '#d6b080' : 
                      color === 'Brown' ? '#78350f' : 
                      color === 'Cream' ? '#fef3c7' : 
                      color === 'Light Blue' ? '#bfdbfe' : 
                      color === 'Beige' ? '#e5e5d5' : '#cccccc'
                  }}
                  aria-label={color}
                />
              ))}
            </div>
          </div>

          {/* Size selection */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-medium text-gray-900">Size: {selectedSize}</h3>
              <button className="text-sm text-gray-600 underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 border rounded ${
                    selectedSize === size 
                      ? 'bg-gray-900 text-white border-gray-900' 
                      : 'border-gray-300 text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Quantity</h3>
            <div className="flex items-center border border-gray-300 rounded w-32">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full text-center border-none focus:outline-none focus:ring-0"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                +
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex space-x-4 mb-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gray-900 text-white py-3 px-6 rounded hover:bg-gray-800 transition-colors flex items-center justify-center"
            >
              <ShoppingBag size={20} className="mr-2" />
              Add to Cart
            </button>
            <button
              onClick={handleAddToWishlist}
              className={`p-4 rounded border ${
                isInWishlist(product.id) 
                  ? 'bg-red-500 text-white border-red-500' 
                  : 'bg-white text-gray-900 border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Heart size={20} />
            </button>
          </div>

          {/* Shipping & Returns */}
          <div className="border-t border-gray-200 pt-6 space-y-4">
            <div className="flex items-start">
              <TruckIcon size={20} className="text-gray-600 mr-3 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Free Shipping</h4>
                <p className="text-gray-600 text-sm">On all orders over $75</p>
              </div>
            </div>
            <div className="flex items-start">
              <RotateCcw size={20} className="text-gray-600 mr-3 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Easy Returns</h4>
                <p className="text-gray-600 text-sm">30 day return policy</p>
              </div>
            </div>
            <div className="flex items-start">
              <Shield size={20} className="text-gray-600 mr-3 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Secure Checkout</h4>
                <p className="text-gray-600 text-sm">SSL/TLS encryption for security</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product tabs */}
      <div className="mb-16">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px space-x-8">
            <button
              onClick={() => setActiveTab('description')}
              className={`py-4 text-sm font-medium border-b-2 ${
                activeTab === 'description'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`py-4 text-sm font-medium border-b-2 ${
                activeTab === 'details'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Details & Care
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`py-4 text-sm font-medium border-b-2 ${
                activeTab === 'shipping'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Shipping & Returns
            </button>
          </nav>
        </div>

        <div className="py-6">
          {activeTab === 'description' && (
            <div className="prose max-w-none">
              <p className="mb-4">{product.description}</p>
              <p>
                Our commitment to quality is evident in every stitch. This {product.name.toLowerCase()} is designed to provide comfort, style, and durability that lasts through countless wears and washes.
              </p>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="prose max-w-none">
              <h3 className="text-lg font-medium mb-4">Materials & Composition</h3>
              <ul className="list-disc pl-5 mb-6">
                <li>Premium quality fabrics selected for comfort and durability</li>
                <li>Ethically manufactured with sustainable practices</li>
                <li>Reinforced stitching at stress points for extended wear</li>
                <li>YKK zippers and quality hardware throughout</li>
              </ul>

              <h3 className="text-lg font-medium mb-4">Care Instructions</h3>
              <ul className="list-disc pl-5">
                <li>Machine wash cold with similar colors</li>
                <li>Gentle cycle recommended</li>
                <li>Tumble dry low or lay flat to dry</li>
                <li>Cool iron if needed</li>
                <li>Do not bleach</li>
              </ul>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="prose max-w-none">
              <h3 className="text-lg font-medium mb-4">Shipping Information</h3>
              <ul className="list-disc pl-5 mb-6">
                <li>Free standard shipping on all orders over $75</li>
                <li>Standard shipping (5-7 business days): $4.99</li>
                <li>Express shipping (2-3 business days): $12.99</li>
                <li>Next day delivery: $24.99 (order before 2pm EST)</li>
                <li>International shipping available to select countries</li>
              </ul>

              <h3 className="text-lg font-medium mb-4">Return Policy</h3>
              <p className="mb-4">
                We offer a 30-day return policy on all unworn and unused items with original tags attached. 
                Returns must be initiated within 30 days of receiving your order.
              </p>
              <p>
                For hygiene reasons, undergarments and swimwear cannot be returned unless defective.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <ProductGrid products={relatedProducts} title="You May Also Like" />
      )}
    </div>
  );
};