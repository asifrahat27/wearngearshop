import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, addToWishlist, isInWishlist } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Add with default color and size
    addToCart(product, 1, product.colors[0], product.sizes[1]);
  };

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView(product);
  };

  return (
    <div 
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden aspect-[3/4] bg-gray-100 mb-4 transition-all">
          <img
            src={product.images[currentImageIndex]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Action buttons */}
          <div className={`absolute right-4 top-4 flex flex-col space-y-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button 
              onClick={handleAddToWishlist}
              className={`p-2 rounded-full ${isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white text-gray-900'} shadow-md hover:transform hover:scale-105 transition-all`}
            >
              <Heart size={16} />
            </button>
            <button 
              onClick={handleQuickView}
              className="p-2 rounded-full bg-white text-gray-900 shadow-md hover:transform hover:scale-105 transition-all"
            >
              <Eye size={16} />
            </button>
          </div>

          {/* Add to cart button */}
          <div className={`absolute bottom-0 left-0 right-0 bg-gray-900 text-white py-3 flex justify-center transform transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
            <button 
              onClick={handleAddToCart}
              className="flex items-center space-x-2"
            >
              <ShoppingBag size={16} />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>

        <h3 className="text-gray-900 font-medium">{product.name}</h3>
        <p className="text-gray-900 font-bold mt-1">${product.price.toFixed(2)}</p>
        
        {/* Color options */}
        <div className="mt-2 flex space-x-2">
          {product.colors.slice(0, 3).map((color) => (
            <div 
              key={color}
              className="w-4 h-4 rounded-full border border-gray-300"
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
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
          )}
        </div>
      </Link>
    </div>
  );
};