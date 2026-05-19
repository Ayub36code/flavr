// src/types/index.ts

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  label: string; // 'Home', 'Work', 'Other'
  street: string;
  city: string;
  coordinates?: { lat: number; lng: number };
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  categoryId: string;
  tags: string[];
  isPopular?: boolean;
  isFeatured?: boolean;
  isTodaysSpecial?: boolean;
  isAvailable: boolean;
  rating?: number;
  prepTime?: number; // minutes
  calories?: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'mobile_money' | 'cash_on_delivery' | 'card';

export interface Order {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  address: Address;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
  estimatedDelivery?: string;
  rider?: {
    name: string;
    phone: string;
    rating: number;
  };
}

export interface Restaurant {
  id: string;
  name: string;
  tagline: string;
  banner: string;
  logo: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  isOpen: boolean;
  openingHours: string;
  phone: string;
  address: string;
}

// Navigation param types
export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
  ProductDetails: { item: MenuItem };
  OrderTracking: { orderId: string };
  Checkout: undefined;
  AddAddress: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Menu: undefined;
  Cart: undefined;
  Profile: undefined;
};
