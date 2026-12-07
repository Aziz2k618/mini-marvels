import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductPricing } from "../utils/productPricing";
import { useProducts } from "./ProductContext";

const CART_STORAGE_KEY = "mini-marvels-cart-v1";
const CartContext = createContext(null);

function readStoredCart() {
  if (typeof window === "undefined") return [];

  try {
    const saved = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];

    return saved
      .filter((item) => item && item.productId != null)
      .map((item) => ({
        productId: item.productId,
        quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(readStoredCart);
  const { products } = useProducts();

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // The in-memory cart still works when browser storage is unavailable.
    }
  }, [entries]);

  const items = useMemo(
    () =>
      entries
        .map((entry) => {
          const product = products.find(
            (item) => String(item.id) === String(entry.productId)
          );
          if (!product) return null;

          const pricing = getProductPricing(product);
          return {
            ...product,
            quantity: entry.quantity,
            pricing,
            unitPrice: pricing.currentPrice ?? 0,
            lineTotal: (pricing.currentPrice ?? 0) * entry.quantity,
          };
        })
        .filter(Boolean),
    [entries, products]
  );

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product?.id) throw new Error("This product cannot be added right now.");
    if (product.stockStatus === "out-of-stock") {
      throw new Error("This product is currently out of stock.");
    }

    const amount = Math.max(1, Math.floor(Number(quantity) || 1));
    setEntries((current) => {
      const existing = current.find(
        (entry) => String(entry.productId) === String(product.id)
      );

      if (!existing) {
        return [...current, { productId: product.id, quantity: amount }];
      }

      return current.map((entry) =>
        String(entry.productId) === String(product.id)
          ? { ...entry, quantity: entry.quantity + amount }
          : entry
      );
    });

    return true;
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    const nextQuantity = Math.floor(Number(quantity));
    if (!Number.isFinite(nextQuantity) || nextQuantity < 1) {
      setEntries((current) =>
        current.filter((entry) => String(entry.productId) !== String(productId))
      );
      return;
    }

    setEntries((current) =>
      current.map((entry) =>
        String(entry.productId) === String(productId)
          ? { ...entry, quantity: nextQuantity }
          : entry
      )
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setEntries((current) =>
      current.filter((entry) => String(entry.productId) !== String(productId))
    );
  }, []);

  const clearCart = useCallback(() => setEntries([]), []);

  const value = useMemo(
    () => ({
      items,
      cartCount,
      subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      isEmpty: items.length === 0,
    }),
    [items, cartCount, subtotal, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }
  return context;
}
