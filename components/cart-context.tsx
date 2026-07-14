"use client";

import { createContext, useContext, useMemo, useState } from "react";

type CartItem = {
  title: string;
  option: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: CartItem) => void;
  updateQuantity: (title: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (item) => {
        setItems((current) => {
          const existing = current.find(
            (entry) => entry.title === item.title && entry.option === item.option
          );
          if (!existing) return [...current, item];
          return current.map((entry) =>
            entry === existing
              ? { ...entry, quantity: entry.quantity + item.quantity }
              : entry
          );
        });
        setIsOpen(true);
      },
      updateQuantity: (title, quantity) => {
        setItems((current) =>
          current
            .map((entry) => (entry.title === title ? { ...entry, quantity } : entry))
            .filter((entry) => entry.quantity > 0)
        );
      }
    }),
    [items, isOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
