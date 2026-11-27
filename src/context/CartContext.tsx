"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { Product } from "@/db/schema";

export interface CartItem {
  id: string; // unique item id based on slug + size + material
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedMaterial: string;
  engravingText?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity: number, size: string, material: string, engraving?: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, newQty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  total: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  giftPackaging: boolean;
  setGiftPackaging: (gift: boolean) => void;
  appliedPromo: string | null;
  applyPromo: (code: string) => { success: boolean; message: string };
  removePromo: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [giftPackaging, setGiftPackaging] = useState(true);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aurelle_cart");
      if (saved) {
        setItems(JSON.parse(saved));
      }
      const savedPromo = localStorage.getItem("aurelle_promo");
      if (savedPromo) {
        setAppliedPromo(savedPromo);
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("aurelle_cart", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [items, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    if (appliedPromo) {
      localStorage.setItem("aurelle_promo", appliedPromo);
    } else {
      localStorage.removeItem("aurelle_promo");
    }
  }, [appliedPromo, isLoaded]);

  const addItem = (
    product: Product,
    quantity: number,
    size: string,
    material: string,
    engraving?: string
  ) => {
    const itemId = `${product.slug}-${material.replace(/\s+/g, "_")}-${size.replace(/\s+/g, "_")}-${engraving || "none"}`;

    setItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.id === itemId);
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      } else {
        return [
          ...prev,
          {
            id: itemId,
            product,
            quantity,
            selectedSize: size,
            selectedMaterial: material,
            engravingText: engraving,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity: newQty } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedPromo(null);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedPromo === "AURELLE10") {
    discountAmount = Math.round(subtotal * 0.1);
  } else if (appliedPromo === "MAISON100") {
    discountAmount = Math.min(100, subtotal);
  }

  const total = Math.max(0, subtotal - discountAmount);

  const freeShippingThreshold = 500;
  const freeShippingRemaining = Math.max(0, freeShippingThreshold - subtotal);

  const applyPromo = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === "AURELLE10") {
      setAppliedPromo("AURELLE10");
      return { success: true, message: "10% private client privilege applied." };
    }
    if (clean === "MAISON100") {
      setAppliedPromo("MAISON100");
      return { success: true, message: "$100 atelier courtesy applied." };
    }
    return { success: false, message: "Invalid privilege code. Try 'AURELLE10'." };
  };

  const removePromo = () => {
    setAppliedPromo(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        itemCount,
        subtotal,
        discountAmount,
        total,
        freeShippingThreshold,
        freeShippingRemaining,
        giftPackaging,
        setGiftPackaging,
        appliedPromo,
        applyPromo,
        removePromo,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
