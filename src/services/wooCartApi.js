import { isWooStoreConfigured } from "./wooStoreApi";

const CART_TOKEN_KEY = "mini-marvels-woo-cart-token-v1";
const CART_PATH = "/wp-json/wc/store/v1/cart";

function getCartApiUrl() {
  const storeUrl = import.meta.env.VITE_WOOCOMMERCE_URL?.trim();
  if (!storeUrl) return null;
  if (import.meta.env.DEV) return `/woo-store-api${CART_PATH}`;
  return `${storeUrl.replace(/\\/$/, "")}${CART_PATH}`;
}

function readCartToken() {
  try {
    return window.localStorage.getItem(CART_TOKEN_KEY);
  } catch {
    return null;
  }
}

function saveCartToken(token) {
  if (!token) return;
  try {
    window.localStorage.setItem(CART_TOKEN_KEY, token);
  } catch {
    // The current session can still use the token held by WooCommerce cookies.
  }
}

async function requestCart(endpoint = "", { method = "GET", body } = {}) {
  const baseUrl = getCartApiUrl();
  if (!baseUrl || !isWooStoreConfigured()) {
    throw new Error("WooCommerce cart is not configured. Set VITE_WOOCOMMERCE_URL first.");
  }

  const headers = { Accept: "application/json" };
  const token = readCartToken();
  if (token) headers["Cart-Token"] = token;
  if (body) headers["Content-Type"] = "application/json";

  const response = await fetch(`${baseUrl}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
  });

  const nextToken = response.headers.get("Cart-Token");
  if (nextToken) saveCartToken(nextToken);

  let payload;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload?.message ||
      payload?.data?.message ||
      `WooCommerce cart request failed (${response.status}).`;
    throw new Error(message);
  }

  return payload;
}

export function fetchWooCart() {
  return requestCart();
}

export function addWooCartItem(productId, quantity = 1) {
  return requestCart("/add-item", {
    method: "POST",
    body: { id: Number(productId), quantity: Number(quantity) },
  });
}

export function updateWooCartItem(itemKey, quantity) {
  return requestCart("/update-item", {
    method: "POST",
    body: { key: itemKey, quantity: Number(quantity) },
  });
}

export function removeWooCartItem(itemKey) {
  return requestCart("/remove-item", {
    method: "POST",
    body: { key: itemKey },
  });
}

export function clearWooCart(cart) {
  const keys = (cart?.items || []).map((item) => item.key).filter(Boolean);
  return keys.reduce(
    (promise, key) => promise.then(() => removeWooCartItem(key)),
    Promise.resolve(cart)
  );
}

function minorToAmount(value, minorUnit = 2) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed / 10 ** minorUnit : 0;
}

export function mapWooCart(cart, products = []) {
  const minorUnit = Number(cart?.totals?.currency_minor_unit ?? 2);
  return (cart?.items || []).map((item) => {
    const product = products.find((entry) => String(entry.id) === String(item.id));
    const itemMinorUnit = Number(item.prices?.currency_minor_unit ?? minorUnit);
    const currentPrice = minorToAmount(item.prices?.price, itemMinorUnit);
    const regularPrice = minorToAmount(item.prices?.regular_price ?? item.prices?.price, itemMinorUnit);
    const salePrice = minorToAmount(item.prices?.sale_price, itemMinorUnit);
    const image = item.images?.[0]?.src || product?.image || null;
    const quantity = Number(item.quantity) || 1;
    const lineTotal = item.totals?.line_total != null
      ? minorToAmount(item.totals.line_total, Number(item.totals.currency_minor_unit ?? itemMinorUnit))
      : currentPrice * quantity;

    return {
      ...(product || {}),
      id: item.id,
      key: item.key,
      name: item.name || product?.name || "Product",
      quantity,
      image,
      link: product?.link || (item.permalink ? new URL(item.permalink).pathname : "/shop"),
      category: product?.category || item.item_data?.[0]?.value || "Stationery",
      stockStatus: item.is_in_stock === false ? "out-of-stock" : product?.stockStatus || "in-stock",
      pricing: {
        currentPrice,
        regularPrice,
        salePrice: salePrice > 0 && salePrice < regularPrice ? salePrice : null,
        isOnSale: salePrice > 0 && salePrice < regularPrice,
      },
      unitPrice: currentPrice,
      lineTotal,
    };
  });
}
