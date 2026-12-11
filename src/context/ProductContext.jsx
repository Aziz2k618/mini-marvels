import { useCallback, useEffect, useMemo, useState } from "react";
import ProductContext from "./ProductContextValue";
import fallbackProducts from "../data/products";
import { fetchStoreProducts, isWooStoreConfigured } from "../services/wooStoreApi";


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
    if (!isWooStoreConfigured()) return undefined;

    let isActive = true;
    fetchStoreProducts()
      .then((storeProducts) => {
        if (!isActive) return;
        if (storeProducts) setProducts(storeProducts);
        setError(null);
      })
      .catch((requestError) => {
        if (!isActive) return;
        setError(requestError);
        setProducts(fallbackProducts);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  const value = useMemo(
    () => ({ products, isLoading, error, isLive: isWooStoreConfigured() && !error, refreshProducts }),
    [products, isLoading, error, refreshProducts]
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

