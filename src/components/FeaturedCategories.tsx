import React from 'react';
import { CategoryBanner } from './CategoryBanner';

export const FeaturedCategories: React.FC = () => {
  const categories = [
    {
      name: 'Outerwear',
      image: 'https://images.pexels.com/photos/6770028/pexels-photo-6770028.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      description: 'Premium outerwear to keep you stylish in any weather.'
    },
    {
      name: 'Dresses',
      image: 'https://images.pexels.com/photos/6311395/pexels-photo-6311395.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      description: 'Elegant dresses for every occasion.'
    },
    {
      name: 'Shoes',
      image: 'https://images.pexels.com/photos/2562992/pexels-photo-2562992.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      description: 'Footwear that combines style and comfort.'
    }
  ];

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryBanner
              key={category.name}
              category={category.name}
              image={category.image}
              description={category.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};