// src/store/authStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  continueAsGuest: () => void;
  logout: () => void;
  clearError: () => void;
  updateUser: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isGuest: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          // Simulate API call
          await new Promise((r) => setTimeout(r, 1200));

          if (email === 'demo@flavr.app' && password === 'password') {
            const user: User = {
              id: 'u1',
              name: 'Alex Mukasa',
              email: 'demo@flavr.app',
              phone: '+256 700 987 654',
              addresses: [
                {
                  id: 'a1',
                  label: 'Home',
                  street: '14 Nakasero Hill Road',
                  city: 'Kampala',
                  isDefault: true,
                },
              ],
            };
            set({ user, isAuthenticated: true, isGuest: false, isLoading: false });
          } else {
            throw new Error('Invalid email or password.');
          }
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
        }
      },

      signup: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((r) => setTimeout(r, 1500));
          const user: User = {
            id: `u_${Date.now()}`,
            name,
            email,
            addresses: [],
          };
          set({ user, isAuthenticated: true, isGuest: false, isLoading: false });
        } catch (e: any) {
          set({ error: e.message, isLoading: false });
        }
      },

      continueAsGuest: () => {
        set({ isGuest: true, isAuthenticated: false });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, isGuest: false });
      },

      clearError: () => set({ error: null }),

      updateUser: (data) => {
        const user = get().user;
        if (user) set({ user: { ...user, ...data } });
      },
    }),
    {
      name: 'flavr-auth',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
