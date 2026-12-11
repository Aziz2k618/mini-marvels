import { useCallback, useEffect, useMemo, useState } from "react";
import CartContext from "./CartContextValue";
import { getProductPricing } from "../utils/productPricing";
import { useProducts } from "./ProductContext";
import { isWooStoreConfigured } from "../services/wooStoreApi";
import { addWooCartItem, clearWooCart, fetchWooCart, mapWooCart, removeWooCartItem, updateWooCartItem } from "../services/wooCartApi";

const CART_STORAGE_KEY = "mini-marvels-cart-v1";

function readStoredCart() {
  if (typeof window === "undefined") return [];
  try {
    const saved = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => item && item.productId != null).map((item) => ({
      productId: item.productId,
      quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
    }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(readStoredCart);
  const [wooCart, setWooCart] = useState(null);
  const [isLoading, setIsLoading] = useState(isWooStoreConfigured());
  const [error, setError] = useState(null);
  const { products } = useProducts();
  const useWooCart = isWooStoreConfigured();

  const refreshCart = useCallback(async () => {
    if (!useWooCart) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      setWooCart(await fetchWooCart());
    } catch (requestError) {
      setError(requestError);
    } finally {
      setIsLoading(false);
    }
  }, [useWooCart]);

  useEffect(() => {
    if (!useWooCart) return undefined;

    let isActive = true;
    fetchWooCart()
      .then((nextCart) => {
        if (!isActive) return;
        setWooCart(nextCart);
        setError(null);
      })
      .catch((requestError) => {
        if (isActive) setError(requestError);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [useWooCart]);

  useEffect(() => {
    if (useWooCart) return;
    try { window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries)); } catch {
      // In-memory fallback remains available if browser storage is disabled.
    }
  }, [entries, useWooCart]);

  const localItems = useMemo(() => entries.map((entry) => {
    const product = products.find((item) => String(item.id) === String(entry.productId));
    if (!product) return null;
    const pricing = getProductPricing(product);
    return { ...product, quantity: entry.quantity, pricing, unitPrice: pricing.currentPrice ?? 0, lineTotal: (pricing.currentPrice ?? 0) * entry.quantity };
  }).filter(Boolean), [entries, products]);

  const items = useWooCart ? mapWooCart(wooCart, products) : localItems;
  const cartCount = useWooCart ? Number(wooCart?.items_count ?? items.reduce((sum, item) => sum + item.quantity, 0)) : items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = useWooCart ? Number(wooCart?.totals?.total_items ?? 0) / 10 ** Number(wooCart?.totals?.currency_minor_unit ?? 2) : items.reduce((sum, item) => sum + item.lineTotal, 0);

  const addToCart = useCallback(async (product, quantity = 1) => {
    if (!product?.id) throw new Error("This product cannot be added right now.");
    if (product.stockStatus === "out-of-stock") throw new Error("This product is currently out of stock.");
    const amount = Math.max(1, Math.floor(Number(quantity) || 1));
    if (useWooCart) {
      // Ensure the initial GET has issued a Cart-Token before the first mutation.
      if (!wooCart) setWooCart(await fetchWooCart());
      setWooCart(await addWooCartItem(product.id, amount));
      setError(null);
      return true;
    }
    setEntries((current) => {
      const existing = current.find((entry) => String(entry.productId) === String(product.id));
      if (!existing) return [...current, { productId: product.id, quantity: amount }];
      return current.map((entry) => String(entry.productId) === String(product.id) ? { ...entry, quantity: entry.quantity + amount } : entry);
    });
    return true;
  }, [useWooCart, wooCart]);

  const removeFromCart = useCallback(async (productId) => {
    if (!useWooCart) {
      setEntries((current) => current.filter((entry) => String(entry.productId) !== String(productId)));
      return;
    }
    const item = items.find((entry) => String(entry.id) === String(productId));
    if (!item?.key) return;
    setWooCart(await removeWooCartItem(item.key));
    setError(null);
  }, [useWooCart, items]);

  const updateQuantity = useCallback(async (productId, quantity) => {
    const nextQuantity = Math.floor(Number(quantity));
    if (!Number.isFinite(nextQuantity) || nextQuantity < 1) return removeFromCart(productId);
    if (!useWooCart) {
      setEntries((current) => current.map((entry) => String(entry.productId) === String(productId) ? { ...entry, quantity: nextQuantity } : entry));
      return;
    }
    const item = items.find((entry) => String(entry.id) === String(productId));
    if (!item?.key) throw new Error("This cart item could not be found. Refresh your bag.");
    setWooCart(await updateWooCartItem(item.key, nextQuantity));
    setError(null);
  }, [useWooCart, items, removeFromCart]);

  const clearCart = useCallback(async () => {
    if (!useWooCart) { setEntries([]); return; }
    setWooCart(await clearWooCart(wooCart) || await fetchWooCart());
    setError(null);
  }, [useWooCart, wooCart]);

  const value = useMemo(() => ({
    items, cartCount, subtotal, addToCart, updateQuantity, removeFromCart, clearCart, refreshCart,
    isLoading, error, isWooCommerceCart: useWooCart, isEmpty: items.length === 0,
  }), [items, cartCount, subtotal, addToCart, updateQuantity, removeFromCart, clearCart, refreshCart, isLoading, error, useWooCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

