import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartPage: React.FC = () => {
  const { cart, updateCartItemQuantity, removeFromCart, clearCart } = useShop();
  
  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  
  const shippingCost = subtotal > 75 ? 0 : 4.99;
  const total = subtotal + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingBag size={48} className="mx-auto text-gray-400 mb-4" />
          <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link
            to="/"
            className="bg-gray-900 text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors inline-block"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium">
                  {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
                </h2>
                <button
                  onClick={clearCart}
                  className="text-red-600 text-sm hover:text-red-800"
                >
                  Clear Cart
                </button>
              </div>
            </div>
            
            {/* Cart item list */}
            <ul>
              {cart.map((item, index) => (
                <li 
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} 
                  className={`p-6 ${
                    index !== cart.length - 1 ? 'border-b border-gray-200' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start">
                    {/* Product image */}
                    <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden mr-6 mb-4 sm:mb-0">
                      <Link to={`/product/${item.product.id}`}>
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    </div>
                    
                    {/* Product details */}
                    <div className="flex-1">
                      <Link to={`/product/${item.product.id}`} className="font-medium text-gray-900 hover:text-gray-600">
                        {item.product.name}
                      </Link>
                      
                      <div className="mt-1 text-sm text-gray-600">
                        <span className="mr-4">Color: {item.selectedColor}</span>
                        <span>Size: {item.selectedSize}</span>
                      </div>
                      
                      <div className="mt-4 flex justify-between items-center">
                        <div className="flex border border-gray-300 rounded w-24">
                          <button
                            onClick={() => 
                              updateCartItemQuantity(
                                item.product.id, 
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            className="px-2 py-1 text-gray-600 hover:text-gray-900"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => {
                              const value = parseInt(e.target.value);
                              if (value > 0) {
                                updateCartItemQuantity(item.product.id, value);
                              }
                            }}
                            className="w-full text-center border-none focus:outline-none focus:ring-0"
                          />
                          <button
                            onClick={() => 
                              updateCartItemQuantity(
                                item.product.id, 
                                item.quantity + 1
                              )
                            }
                            className="px-2 py-1 text-gray-600 hover:text-gray-900"
                          >
                            +
                          </button>
                        </div>
                        
                        <div className="flex items-center">
                          <span className="font-medium mr-4">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-gray-400 hover:text-red-600"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-6">
            <Link to="/" className="text-gray-600 hover:text-gray-900 flex items-center">
              <ShoppingBag size={16} className="mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
            <h2 className="text-lg font-medium mb-6">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                {shippingCost === 0 ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  <span>${shippingCost.toFixed(2)}</span>
                )}
              </div>
              
              <div className="border-t border-gray-200 pt-4 flex justify-between">
                <span className="font-medium">Total</span>
                <span className="font-bold text-lg">${total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mt-6">
              <button className="w-full bg-gray-900 text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors">
                Proceed to Checkout
              </button>
            </div>
            
            <div className="mt-4 text-sm text-gray-600">
              <p>We accept:</p>
              <div className="flex space-x-2 mt-2">
                <div className="w-8 h-5 bg-gray-800 rounded"></div>
                <div className="w-8 h-5 bg-blue-600 rounded"></div>
                <div className="w-8 h-5 bg-red-500 rounded"></div>
                <div className="w-8 h-5 bg-yellow-500 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};