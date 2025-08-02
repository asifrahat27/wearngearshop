import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X,
  User
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { categories } from '../data/products';

export const Navbar: React.FC = () => {
  const { cart } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <nav className="sticky top-0 bg-white z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-emerald-700" style={{ fontFamily: 'Arial', letterSpacing: '-1px' }}>
            WEAR{' '}
            <span className="relative" style={{ 
              display: 'inline-block',
              transform: 'skew(-10deg)',
              marginLeft: '2px',
              marginRight: '2px'
            }}>
              'n
            </span>{' '}
            GEAR
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {categories.slice(0, 5).map((category) => (
              <Link
                key={category}
                to={category === 'All' ? '/' : `/category/${category.toLowerCase()}`}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleSearch}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Search size={20} />
            </button>
            <Link to="/wishlist" className="text-gray-600 hover:text-gray-900 transition-colors">
              <Heart size={20} />
            </Link>
            <Link to="/cart" className="text-gray-600 hover:text-gray-900 transition-colors relative">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link to="/account" className="text-gray-600 hover:text-gray-900 transition-colors hidden md:block">
              <User size={20} />
            </Link>
            <button 
              onClick={toggleMenu} 
              className="md:hidden text-gray-600 hover:text-gray-900 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="py-4 border-t border-gray-100 bg-white">
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button 
                type="submit" 
                className="bg-gray-900 text-white p-2 rounded-r hover:bg-gray-800 transition-colors"
              >
                <Search size={20} />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="flex flex-col py-4 space-y-4">
              {categories.map((category) => (
                <Link
                  key={category}
                  to={category === 'All' ? '/' : `/category/${category.toLowerCase()}`}
                  className="text-gray-600 hover:text-gray-900 transition-colors px-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category}
                </Link>
              ))}
              <Link
                to="/account"
                className="text-gray-600 hover:text-gray-900 transition-colors px-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Account
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};