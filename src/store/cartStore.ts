// src/store/cartStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, MenuItem } from '../types';
import { DELIVERY_FEE } from '../constants/mockData';

interface CartState {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const existing = get().items.find((ci) => ci.item.id === item.id);
        if (existing) {
          set({
            items: get().items.map((ci) =>
              ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
            ),
          });
        } else {
          set({ items: [...get().items, { item, quantity: 1 }] });
        }
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter((ci) => ci.item.id !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map((ci) =>
            ci.item.id === itemId ? { ...ci, quantity } : ci
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getItemQuantity: (itemId) => {
        const found = get().items.find((ci) => ci.item.id === itemId);
        return found?.quantity ?? 0;
      },

      get subtotal() {
        return get().items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
      },

      get deliveryFee() {
        return get().items.length > 0 ? DELIVERY_FEE : 0;
      },

      get total() {
        const s = get().items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
        return s > 0 ? s + DELIVERY_FEE : 0;
      },

      get itemCount() {
        return get().items.reduce((sum, ci) => sum + ci.quantity, 0);
      },
    }),
    {
      name: 'flavr-cart',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
