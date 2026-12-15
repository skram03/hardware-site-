"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { HardwareProduct, QuoteItem } from "@/types";

interface QuoteContextValue {
  items: QuoteItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (product: HardwareProduct, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  totalItems: number;
  subtotal: number;
  totalSavings: number;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

const STORAGE_KEY = "forge-volt-quote-v1";

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as QuoteItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore invalid local storage state
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addItem = (product: HardwareProduct, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + qty }
            : entry
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, quantity: qty } : entry
      )
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const clearAll = () => setItems([]);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  let subtotal = 0;
  let totalSavings = 0;
  for (const { product, quantity } of items) {
    const raw = product.price * quantity;
    const eligible = quantity >= product.bulkMinQty;
    const discount = eligible ? Math.round((raw * product.bulkDiscountPct) / 100) : 0;
    subtotal += raw - discount;
    totalSavings += discount;
  }

  return (
    <QuoteContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        addItem,
        updateQty,
        removeItem,
        clearAll,
        totalItems,
        subtotal,
        totalSavings,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside QuoteProvider");
  return ctx;
}
