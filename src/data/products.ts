import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic Cotton T-Shirt',
    price: 29.99,
    images: [
      'https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Premium cotton t-shirt with a relaxed fit. Perfect for everyday wear and designed for comfort and durability.',
    colors: ['White', 'Black', 'Navy', 'Gray'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'T-Shirts'
  },
  {
    id: '2',
    name: 'Slim Fit Jeans',
    price: 89.99,
    images: [
      'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Modern slim fit jeans with stretch for maximum comfort. These versatile jeans can be dressed up or down for any occasion.',
    colors: ['Blue', 'Black', 'Gray'],
    sizes: ['28', '30', '32', '34', '36'],
    category: 'Jeans'
  },
  {
    id: '3',
    name: 'Cashmere Sweater',
    price: 149.99,
    images: [
      'https://images.pexels.com/photos/45982/pexels-photo-45982.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/6311387/pexels-photo-6311387.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Luxurious cashmere sweater that combines warmth and elegance. The perfect addition to your cold-weather wardrobe.',
    colors: ['Camel', 'Burgundy', 'Forest Green'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Sweaters'
  },
  {
    id: '4',
    name: 'Structured Blazer',
    price: 199.99,
    images: [
      'https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/6626967/pexels-photo-6626967.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Tailored blazer with a modern silhouette. Perfect for both professional settings and elevating casual outfits.',
    colors: ['Black', 'Navy', 'Gray'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Jackets'
  },
  {
    id: '5',
    name: 'Leather Ankle Boots',
    price: 249.99,
    images: [
      'https://images.pexels.com/photos/2562992/pexels-photo-2562992.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/4252950/pexels-photo-4252950.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Classic leather ankle boots made with premium materials. Versatile design that complements any outfit.',
    colors: ['Black', 'Brown', 'Tan'],
    sizes: ['36', '37', '38', '39', '40', '41', '42'],
    category: 'Shoes'
  },
  {
    id: '6',
    name: 'Silk Button-Up Shirt',
    price: 119.99,
    images: [
      'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/6311530/pexels-photo-6311530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Elegant silk button-up shirt that transitions seamlessly from day to night. Luxurious feel with timeless appeal.',
    colors: ['White', 'Black', 'Blue', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'Shirts'
  },
  {
    id: '7',
    name: 'Wool Peacoat',
    price: 299.99,
    images: [
      'https://images.pexels.com/photos/6770028/pexels-photo-6770028.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/7691283/pexels-photo-7691283.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Classic wool peacoat designed to keep you warm and stylish during colder months. Timeless design with modern details.',
    colors: ['Navy', 'Black', 'Camel'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Outerwear'
  },
  {
    id: '8',
    name: 'Linen Summer Dress',
    price: 159.99,
    images: [
      'https://images.pexels.com/photos/6311386/pexels-photo-6311386.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/6311395/pexels-photo-6311395.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    description: 'Lightweight linen dress perfect for warm weather. Effortlessly chic with a comfortable, relaxed fit.',
    colors: ['White', 'Beige', 'Light Blue'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'Dresses'
  }
];

export const categories = [
  'All',
  'T-Shirts',
  'Shirts',
  'Sweaters',
  'Jeans',
  'Dresses',
  'Jackets',
  'Outerwear',
  'Shoes'
];