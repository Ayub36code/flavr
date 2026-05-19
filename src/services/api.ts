// src/services/api.ts
// This is the service layer that would connect to your real backend.
// Currently using mock data + simulated delays.

import {
  MENU_ITEMS,
  CATEGORIES,
  RESTAURANT,
} from '@/constants/mockData';
import { Category, MenuItem, Restaurant } from '@/types';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ─── Auth API
export const AuthAPI = {
  login: async (email: string, password: string) => {
    await delay(1000);
    if (email && password) return { token: 'mock_token_xyz', userId: 'u1' };
    throw new Error('Invalid credentials');
  },

  signup: async (name: string, email: string, password: string) => {
    await delay(1200);
    return { token: 'mock_token_new', userId: `u_${Date.now()}` };
  },

  logout: async () => {
    await delay(300);
    return true;
  },
};

// ─── Menu API
export const MenuAPI = {
  getRestaurant: async (): Promise<Restaurant> => {
    await delay(500);
    return RESTAURANT;
  },

  getCategories: async (): Promise<Category[]> => {
    await delay(300);
    return CATEGORIES;
  },

  getMenuItems: async (categoryId?: string): Promise<MenuItem[]> => {
    await delay(600);
    if (!categoryId || categoryId === 'c0') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.categoryId === categoryId);
  },

  getMenuItem: async (id: string): Promise<MenuItem | undefined> => {
    await delay(200);
    return MENU_ITEMS.find((item) => item.id === id);
  },

  getFeatured: async (): Promise<MenuItem[]> => {
    await delay(400);
    return MENU_ITEMS.filter((item) => item.isFeatured);
  },

  getPopular: async (): Promise<MenuItem[]> => {
    await delay(400);
    return MENU_ITEMS.filter((item) => item.isPopular);
  },

  getTodaysSpecials: async (): Promise<MenuItem[]> => {
    await delay(300);
    return MENU_ITEMS.filter((item) => item.isTodaysSpecial);
  },
};

// ─── Order API ────────────────────────────────────────────────────────────────
export const OrderAPI = {
  placeOrder: async (payload: any) => {
    await delay(1500);
    return { orderId: `ord_${Date.now()}`, status: 'confirmed' };
  },

  getOrderStatus: async (orderId: string) => {
    await delay(400);
    return { status: 'preparing' };
  },

  getOrderHistory: async (userId: string) => {
    await delay(600);
    return [];
  },
};
