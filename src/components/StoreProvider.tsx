"use client";

import React, { createContext, useContext, useState } from "react";
import {
  DEFAULT_SETTINGS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
} from "@/lib/data";
import {
  CartItem,
  Order,
  OrderStatus,
  Product,
  Review,
  StoreSettings,
} from "@/lib/types";

interface StoreContextType {
  settings: StoreSettings;
  updateSettings: (next: Partial<StoreSettings>) => void;
  products: Product[];
  addProduct: (p: Product) => void;
  toggleProductPublish: (id: string) => void;
  reviews: Review[];
  addReview: (r: Omit<Review, "id" | "date">) => void;
  updateReviewStatus: (id: string, status: Review["status"]) => void;
  deleteReview: (id: string) => void;
  orders: Order[];
  createOrder: (order: Omit<Order, "id" | "createdAt" | "status" | "courier" | "successRate">) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  assignCourier: (id: string, courier: Order["courier"]) => void;
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, qty?: number, comboLabel?: string, unitPrice?: number) => void;
  removeFromCart: (index: number) => void;
  updateCartQty: (index: number, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const updateSettings = (next: Partial<StoreSettings>) =>
    setSettings((prev) => ({ ...prev, ...next }));

  const addProduct = (p: Product) => setProducts((prev) => [p, ...prev]);

  const toggleProductPublish = (id: string) =>
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p))
    );

  const addReview = (r: Omit<Review, "id" | "date">) => {
    const newReview: Review = {
      ...r,
      id: `r-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const updateReviewStatus = (id: string, status: Review["status"]) =>
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));

  const deleteReview = (id: string) =>
    setReviews((prev) => prev.filter((r) => r.id !== id));

  const createOrder = (
    payload: Omit<Order, "id" | "createdAt" | "status" | "courier" | "successRate">
  ): Order => {
    const newOrder: Order = {
      ...payload,
      id: `TH-${1045 + orders.length}`,
      status: "Pending",
      courier: "Not Assigned",
      successRate: 85,
      createdAt: "এইমাত্র",
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (id: string, status: OrderStatus) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  const assignCourier = (id: string, courier: Order["courier"]) =>
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, courier, status: "On Delivery" } : o
      )
    );

  const addToCart = (
    product: Product,
    qty = 1,
    comboLabel?: string,
    unitPrice?: number
  ) => {
    const priceToUse = unitPrice ?? product.price;
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.comboLabel === comboLabel
      );
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [...prev, { product, qty, comboLabel, unitPrice: priceToUse }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) =>
    setCart((prev) => prev.filter((_, i) => i !== index));

  const updateCartQty = (index: number, qty: number) => {
    if (qty < 1) return;
    setCart((prev) =>
      prev.map((item, i) => (i === index ? { ...item, qty } : item))
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        settings,
        updateSettings,
        products,
        addProduct,
        toggleProductPublish,
        reviews,
        addReview,
        updateReviewStatus,
        deleteReview,
        orders,
        createOrder,
        updateOrderStatus,
        assignCourier,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
