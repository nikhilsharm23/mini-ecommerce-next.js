"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/data/products";

export interface CartItem { product: Product; quantity: number }
interface CartState {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export const useCart = create<CartState>()(persist((set) => ({
  items: [],
  addToCart: (product, quantity = 1) => set((state) => {
    const current = state.items.find((item) => item.product.id === product.id);
    return { items: current
      ? state.items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
      : [...state.items, { product, quantity }] };
  }),
  updateQuantity: (id, quantity) => set((state) => ({ items: quantity < 1
    ? state.items.filter((item) => item.product.id !== id)
    : state.items.map((item) => item.product.id === id ? { ...item, quantity } : item) })),
  removeFromCart: (id) => set((state) => ({ items: state.items.filter((item) => item.product.id !== id) })),
  clearCart: () => set({ items: [] }),
}), { name: "cart-storage" }));
