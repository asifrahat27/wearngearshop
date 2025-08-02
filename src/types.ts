export interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  colors: string[];
  sizes: string[];
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface WishlistItem {
  product: Product;
}