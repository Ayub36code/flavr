// src/store/orderStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Order, CartItem, Address, PaymentMethod } from '../types';
import { DELIVERY_FEE, MOCK_ORDERS } from '../constants/mockData';

interface OrderState {
  orders: Order[];
  activeOrderId: string | null;
  placeOrder: (
    items: CartItem[],
    address: Address,
    paymentMethod: PaymentMethod
  ) => Promise<string>;
  getOrder: (id: string) => Order | undefined;
  simulateStatusUpdate: (orderId: string) => void;
}

const STATUS_SEQUENCE = [
  'confirmed',
  'preparing',
  'out_for_delivery',
  'delivered',
] as const;

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: MOCK_ORDERS,
      activeOrderId: null,

      placeOrder: async (items, address, paymentMethod) => {
        await new Promise((r) => setTimeout(r, 1500));

        const subtotal = items.reduce(
          (sum, ci) => sum + ci.item.price * ci.quantity,
          0
        );
        const order: Order = {
          id: `ord_${Date.now()}`,
          items,
          status: 'pending',
          address,
          paymentMethod,
          subtotal,
          deliveryFee: DELIVERY_FEE,
          total: subtotal + DELIVERY_FEE,
          createdAt: new Date().toISOString(),
          estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
          rider: {
            name: 'Brian Otieno',
            phone: '+256 701 234 567',
            rating: 4.8,
          },
        };

        set({ orders: [order, ...get().orders], activeOrderId: order.id });
        return order.id;
      },

      getOrder: (id) => get().orders.find((o) => o.id === id),

      simulateStatusUpdate: (orderId) => {
        const order = get().orders.find((o) => o.id === orderId);
        if (!order) return;
        const currentIndex = STATUS_SEQUENCE.indexOf(order.status as any);
        if (currentIndex < STATUS_SEQUENCE.length - 1) {
          const nextStatus = STATUS_SEQUENCE[currentIndex + 1];
          set({
            orders: get().orders.map((o) =>
              o.id === orderId ? { ...o, status: nextStatus } : o
            ),
          });
        }
      },
    }),
    {
      name: 'flavr-orders',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
