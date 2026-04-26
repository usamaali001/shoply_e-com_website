"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { Product } from "@/types/product";

export type CartItem = Product & {
  cartKey: string;
  quantity: number;
  selectedSize?: string;
};

type AddItemOptions = {
  quantity?: number;
  selectedSize?: string;
};

type CartStore = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, options?: AddItemOptions) => void;
  removeItem: (cartKey: string) => void;
  decreaseItem: (cartKey: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
};

function getCartKey(product: Product, selectedSize?: string) {
  return selectedSize ? `${product.id}:${selectedSize}` : product.id;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      addItem: (product, options) => {
        const quantity = options?.quantity ?? 1;
        const selectedSize = options?.selectedSize;
        const cartKey = getCartKey(product, selectedSize);
        const existing = get().items.find((item) => item.cartKey === cartKey);

        if (existing) {
          set({
            items: get().items.map((item) =>
              item.cartKey === cartKey
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            ),
            isOpen: true,
          });
          return;
        }

        set({
          items: [
            ...get().items,
            { ...product, cartKey, quantity, selectedSize },
          ],
          isOpen: true,
        });
      },

      removeItem: (cartKey) => {
        set({ items: get().items.filter((item) => item.cartKey !== cartKey) });
      },

      decreaseItem: (cartKey) => {
        const item = get().items.find((item) => item.cartKey === cartKey);

        if (!item) return;

        if (item.quantity === 1) {
          get().removeItem(cartKey);
          return;
        }

        set({
          items: get().items.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      totalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    {
      name: "shoply-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
