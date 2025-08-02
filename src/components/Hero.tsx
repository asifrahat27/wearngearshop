import React from 'react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <div className="relative">
      {/* Hero Image */}
      <div className="h-[70vh] bg-gray-900">
        <img
          src="https://images.pexels.com/photos/5698851/pexels-photo-5698851.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Fashion collection showcase"
          className="w-full h-full object-cover opacity-80"
        />
        
        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Elevated Style for Every Occasion
            </h1>
            <p className="text-xl text-white mb-8 max-w-lg mx-auto">
              Discover our latest collection of premium apparel designed for the modern individual.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Link
                to="/category/new-arrivals"
                className="bg-white text-gray-900 px-8 py-3 rounded hover:bg-gray-100 transition-colors font-medium"
              >
                Shop New Arrivals
              </Link>
              <Link
                to="/category/collections"
                className="bg-transparent text-white border border-white px-8 py-3 rounded hover:bg-white hover:bg-opacity-10 transition-colors font-medium"
              >
                Explore Collections
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};