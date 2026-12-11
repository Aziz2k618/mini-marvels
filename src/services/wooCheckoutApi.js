import { isWooStoreConfigured } from "./wooStoreApi";

const CART_TOKEN_KEY = "mini-marvels-woo-cart-token-v1";
const API_PATH = "/wp-json/wc/store/v1";

function getApiUrl() {
  const storeUrl = import.meta.env.VITE_WOOCOMMERCE_URL?.trim();
  if (!storeUrl) return null;
  if (import.meta.env.DEV) return `/woo-store-api${API_PATH}`;
  return `${storeUrl.endsWith("/") ? storeUrl.slice(0, -1) : storeUrl}${API_PATH}`;
}

function readCartToken() {
  try {
    return window.localStorage.getItem(CART_TOKEN_KEY);
  } catch {
    return null;
  }
}

async function request(path, { method = "GET", body } = {}) {
  const baseUrl = getApiUrl();
  if (!baseUrl || !isWooStoreConfigured()) {
    throw new Error("Connect WooCommerce before using checkout.");
  }

  const headers = { Accept: "application/json" };
  const cartToken = readCartToken();
  if (cartToken) headers["Cart-Token"] = cartToken;
  if (body) headers["Content-Type"] = "application/json";

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
    cache: "no-store",
  });

  const nextToken = response.headers.get("Cart-Token");
  if (nextToken) {
    try {
      window.localStorage.setItem(CART_TOKEN_KEY, nextToken);
    } catch {
      // The current browser session can continue with WooCommerce cookies.
    }
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    // A non-JSON error is reported below with its HTTP status.
  }

  if (!response.ok) {
    throw new Error(
      payload?.message ||
      payload?.data?.message ||
      `WooCommerce request failed (${response.status}).`
    );
  }

  return payload;
}

export function updateWooCheckoutCustomer(address) {
  const billingAddress = {
    first_name: address.first_name,
    last_name: address.last_name,
    address_1: address.address_1,
    address_2: address.address_2,
    city: address.city,
    state: address.state,
    postcode: address.postcode,
    country: "PK",
    email: address.email,
    phone: address.phone,
  };

  const shippingAddress = {
    first_name: address.first_name,
    last_name: address.last_name,
    address_1: address.address_1,
    address_2: address.address_2,
    city: address.city,
    state: address.state,
    postcode: address.postcode,
    country: "PK",
  };

  return request("/cart/update-customer", {
    method: "POST",
    body: {
      billing_address: billingAddress,
      shipping_address: shippingAddress,
    },
  });
}

export function selectWooShippingRate(packageId, rateId) {
  return request("/cart/select-shipping-rate", {
    method: "POST",
    body: { package_id: Number(packageId), rate_id: rateId },
  });
}

export function placeWooCashOnDeliveryOrder({ address, customerNote, cart }) {
  const billingAddress = {
    first_name: address.first_name,
    last_name: address.last_name,
    address_1: address.address_1,
    address_2: address.address_2,
    city: address.city,
    state: address.state,
    postcode: address.postcode,
    country: "PK",
    email: address.email,
    phone: address.phone,
  };

  const shippingAddress = {
    first_name: address.first_name,
    last_name: address.last_name,
    address_1: address.address_1,
    address_2: address.address_2,
    city: address.city,
    state: address.state,
    postcode: address.postcode,
    country: "PK",
  };

  const expectedTotal = cart?.totals?.total_price;
  return request("/checkout", {
    method: "POST",
    body: {
      billing_address: billingAddress,
      shipping_address: shippingAddress,
      customer_note: customerNote || "",
      payment_method: "cod",
      payment_data: [],
      ...(expectedTotal != null ? { expected_total: String(expectedTotal) } : {}),
    },
  });
}
