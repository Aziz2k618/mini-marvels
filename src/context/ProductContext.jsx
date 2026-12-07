import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import fallbackProducts from "../data/products";
import { fetchStoreProducts, isWooStoreConfigured } from "../services/wooStoreApi";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(fallbackProducts);
  const [isLoading, setIsLoading] = useState(isWooStoreConfigured());
  const [error, setError] = useState(null);

  const refreshProducts = useCallback(async () => {
    if (!isWooStoreConfigured()) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const storeProducts = await fetchStoreProducts();
      if (storeProducts) setProducts(storeProducts);
    } catch (requestError) {
      setError(requestError);
      setProducts(fallbackProducts);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const value = useMemo(
    () => ({ products, isLoading, error, isLive: isWooStoreConfigured() && !error, refreshProducts }),
    [products, isLoading, error, refreshProducts]
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProducts must be used inside ProductProvider.");
  return context;
}
