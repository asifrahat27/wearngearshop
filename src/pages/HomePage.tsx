import React from 'react';
import { Hero } from '../components/Hero';
import { ProductGrid } from '../components/ProductGrid';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { Newsletter } from '../components/Newsletter';
import { products } from '../data/products';

export const HomePage: React.FC = () => {
  // Get featured products (first 4)
  const featuredProducts = products.slice(0, 4);

  // Get new arrivals (last 4)
  const newArrivals = [...products].slice(-4);

  return (
    <div>
      <Hero />
      
      <div className="container mx-auto px-4 py-8">
        <ProductGrid products={featuredProducts} title="Featured Products" />
      </div>
      
      <FeaturedCategories />
      
      <div className="container mx-auto px-4 py-8">
        <ProductGrid products={newArrivals} title="New Arrivals" />
      </div>
      
      <Newsletter />
    </div>
  );
};