import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import { ProductGrid } from '../components/ProductGrid';
import { products, categories } from '../data/products';
import { Product } from '../types';

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedSort, setSelectedSort] = useState<string>('recommended');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const formattedCategory = categoryId 
    ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1)
    : 'All Products';
  
  const matchesCategory = categoryId 
    ? categories.find(cat => cat.toLowerCase() === categoryId.toLowerCase())
    : 'All';

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products];
    
    // Filter by category
    if (categoryId && categoryId.toLowerCase() !== 'all') {
      filtered = filtered.filter(
        (product) => product.category.toLowerCase() === categoryId.toLowerCase()
      );
    }
    
    // Filter by color
    if (selectedColor) {
      filtered = filtered.filter((product) => 
        product.colors.includes(selectedColor)
      );
    }
    
    // Filter by size
    if (selectedSize) {
      filtered = filtered.filter((product) => 
        product.sizes.includes(selectedSize)
      );
    }
    
    // Sort products
    switch (selectedSort) {
      case 'price-low-high':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // In a real app, you would sort by date
        // Here we'll just reverse to simulate "newest"
        filtered.reverse();
        break;
      default:
        // Recommended - default sort
        break;
    }
    
    setFilteredProducts(filtered);
  }, [categoryId, selectedColor, selectedSize, selectedSort]);

  // Get all available colors from products
  const availableColors = Array.from(
    new Set(products.flatMap((product) => product.colors))
  );
  
  // Get all available sizes from products
  const availableSizes = Array.from(
    new Set(products.flatMap((product) => product.sizes))
  ).sort();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="mb-6">
        <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">
          {matchesCategory || 'Products'}
        </span>
      </div>
      
      <h1 className="text-3xl font-bold mb-8">{matchesCategory || 'All Products'}</h1>
      
      {/* Filters and Sort */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center text-gray-900 mb-4 md:mb-0"
          >
            <Filter size={20} className="mr-2" />
            Filter
            <ChevronDown size={16} className={`ml-1 transform transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
          </button>
          
          <div className="flex items-center">
            <span className="text-gray-600 mr-2">Sort by:</span>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="border-gray-300 rounded focus:border-gray-500 focus:ring focus:ring-gray-200 focus:ring-opacity-50"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
        
        {/* Filter panels */}
        {isFilterOpen && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 bg-gray-50 rounded mb-6">
            {/* Color filter */}
            <div>
              <h3 className="font-medium mb-3">Color</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedColor('')}
                  className={`px-3 py-1 rounded text-sm ${
                    selectedColor === '' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 border border-gray-300'
                  }`}
                >
                  All
                </button>
                {availableColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color === selectedColor ? '' : color)}
                    className={`px-3 py-1 rounded text-sm flex items-center ${
                      color === selectedColor ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 border border-gray-300'
                    }`}
                  >
                    <span 
                      className="w-3 h-3 rounded-full mr-2"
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
                    {color}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Size filter */}
            <div>
              <h3 className="font-medium mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedSize('')}
                  className={`px-3 py-1 rounded text-sm ${
                    selectedSize === '' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 border border-gray-300'
                  }`}
                >
                  All
                </button>
                {availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size === selectedSize ? '' : size)}
                    className={`px-3 py-1 rounded text-sm ${
                      size === selectedSize ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 border border-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Reset filters */}
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSelectedColor('');
                  setSelectedSize('');
                  setSelectedSort('recommended');
                }}
                className="text-gray-600 hover:text-gray-900 text-sm underline"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Results */}
      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium mb-2">No products found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your filters or browse our other categories.</p>
          <Link to="/" className="bg-gray-900 text-white px-6 py-2 rounded-sm hover:bg-gray-800 transition-colors">
            Back to Home
          </Link>
        </div>
      )}
    </div>
  );
};