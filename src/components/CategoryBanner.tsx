import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryBannerProps {
  category: string;
  image: string;
  description: string;
}

export const CategoryBanner: React.FC<CategoryBannerProps> = ({ category, image, description }) => {
  const formattedCategory = category.toLowerCase();

  return (
    <div className="relative overflow-hidden h-64 md:h-80 group">
      <img
        src={image}
        alt={category}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white p-6">
        <h3 className="text-2xl md:text-3xl font-bold mb-2">{category}</h3>
        <p className="text-center mb-4 max-w-md">{description}</p>
        <Link
          to={`/category/${formattedCategory}`}
          className="bg-white text-gray-900 px-6 py-2 rounded-sm hover:bg-gray-100 transition-colors inline-block"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
};