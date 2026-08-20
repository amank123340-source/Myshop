export interface Product {
  id: string;
  name: string;
  category: 'audio' | 'smart-home' | 'security' | 'lighting' | 'computers' | 'laptops' | 'cameras' | 'phones' | 'microphones' | 'tablets' | 'wearables' | 'drones' | 'accessories' | 'tvs';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  shortDesc: string;
  description: string;
  image: string;
  gallery?: string[];
  badge?: string;
  specs: {
    connectivity: string;
    batteryOrPower: string;
    compatibility: string;
    warranty: string;
    frequency?: string;
    processorOrSensor?: string;
  };
  features: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
  location: string;
  verified: boolean;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
  avatar?: string;
}

export interface PlacedOrderItem {
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface PlacedOrder {
  id: string;
  date: string;
  items: PlacedOrderItem[];
  total: number;
  paymentMethod: string;
  utrNumber?: string;
  status: 'Confirmed' | 'Packed' | 'Dispatched' | 'Out for Delivery' | 'Delivered';
  trackingNumber: string;
  estimatedDelivery: string;
  customerAddress?: string;
}

export type ActiveTab = 'shop' | 'oneplus-15r' | 'orders' | 'solutions' | 'prompts' | 'support' | 'about';
