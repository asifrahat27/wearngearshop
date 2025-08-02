import React, { useState } from 'react';
import { X, ShoppingBag, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, addToWishlist, isInWishlist } = useShop();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1]);  // Default to a middle size
  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(product.images[0]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    onClose();
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 z-10"
        >
          <X size={24} />
        </button>

        {/* Product Images */}
        <div className="w-full md:w-1/2 p-4">
          <div className="aspect-square bg-gray-100 mb-4">
            <img 
              src={currentImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex space-x-2">
            {product.images.map((image) => (
              <button 
                key={image} 
                className={`w-16 h-16 border-2 rounded ${currentImage === image ? 'border-gray-900' : 'border-gray-200'}`}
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
        <div className="w-full md:w-1/2 p-6 flex flex-col">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
          <p className="text-xl font-bold text-gray-900 mb-4">${product.price.toFixed(2)}</p>
          
          <p className="text-gray-600 mb-6">{product.description}</p>
          
          {/* Color selection */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Color: {selectedColor}</h3>
            <div className="flex space-x-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border ${selectedColor === color ? 'ring-2 ring-offset-2 ring-gray-900' : 'border-gray-300'}`}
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
            <h3 className="text-sm font-medium text-gray-900 mb-2">Size: {selectedSize}</h3>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 px-3 border rounded ${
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
            <h3 className="text-sm font-medium text-gray-900 mb-2">Quantity</h3>
            <div className="flex items-center border border-gray-300 rounded w-32">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1 text-gray-500 hover:text-gray-700"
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
                className="px-3 py-1 text-gray-500 hover:text-gray-700"
              >
                +
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex space-x-4 mb-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gray-900 text-white py-3 px-6 rounded hover:bg-gray-800 transition-colors flex items-center justify-center"
            >
              <ShoppingBag size={18} className="mr-2" />
              Add to Cart
            </button>
            <button
              onClick={handleAddToWishlist}
              className={`p-3 rounded border ${
                isInWishlist(product.id) 
                  ? 'bg-red-500 text-white border-red-500' 
                  : 'bg-white text-gray-900 border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Heart size={18} />
            </button>
          </div>

          <Link 
            to={`/product/${product.id}`} 
            className="text-gray-600 underline text-sm text-center hover:text-gray-900"
          >
            View Full Details
          </Link>
        </div>
      </div>
    </div>
  );
};