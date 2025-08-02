import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart } = useShop();

  const handleAddToCart = (productId: string) => {
    const item = wishlist.find((item) => item.product.id === productId);
    if (item) {
      // Add with default color and size
      addToCart(item.product, 1, item.product.colors[0], item.product.sizes[1]);
      removeFromWishlist(productId);
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <Heart size={48} className="mx-auto text-gray-400 mb-4" />
          <h1 className="text-2xl font-bold mb-4">Your Wishlist is Empty</h1>
          <p className="text-gray-600 mb-8">
            Save items you love to your wishlist. Review them anytime and easily move them to your cart.
          </p>
          <Link
            to="/"
            className="bg-gray-900 text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors inline-block"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div key={item.product.id} className="bg-white rounded-lg shadow-sm overflow-hidden group">
            <div className="relative">
              <Link to={`/product/${item.product.id}`}>
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <button
                onClick={() => removeFromWishlist(item.product.id)}
                className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-red-500 hover:text-white transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="p-4">
              <Link 
                to={`/product/${item.product.id}`}
                className="font-medium text-gray-900 hover:text-gray-600"
              >
                {item.product.name}
              </Link>
              <p className="font-bold mt-1">${item.product.price.toFixed(2)}</p>
              
              <div className="mt-4">
                <button 
                  onClick={() => handleAddToCart(item.product.id)}
                  className="w-full bg-gray-900 text-white py-2 px-4 rounded hover:bg-gray-800 transition-colors flex items-center justify-center"
                >
                  <ShoppingBag size={16} className="mr-2" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Link 
          to="/"
          className="text-gray-600 hover:text-gray-900 inline-flex items-center"
        >
          <ShoppingBag size={16} className="mr-2" />
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};