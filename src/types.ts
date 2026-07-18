export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  image: string;
  images: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  specs: string[];
  colors: { name: string; hex: string; priceModifier: number }[];
  sizes: string[];
  stock: number;
  sold: number;
  isNew?: boolean;
  isSale?: boolean;
  isOutOfStock?: boolean;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface WishlistItem {
  product: Product;
}

export type Page = 
  | 'home'
  | 'shop'
  | 'detail'
  | 'checkout'
  | 'cart'
  | 'about'
  | 'contact'
  | 'register'
  | 'login'
  | 'dashboard';

export interface FilterState {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  rating: number | null;
  screenSizes: string[];
  colors: string[];
  memories: string[];
  conditions: string[];
  searchQuery: string;
}
