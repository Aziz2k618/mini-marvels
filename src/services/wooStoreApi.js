const STORE_API_PATH = "/wp-json/wc/store/v1/products";

function getStoreUrl() {
  const configuredUrl = import.meta.env.VITE_WOOCOMMERCE_URL?.trim();
  if (!configuredUrl) return null;

  // Vite proxies local development requests so the browser is not blocked by
  // the WordPress site's cross-origin policy. Production uses the real site URL.
  if (import.meta.env.DEV) return `/woo-store-api${STORE_API_PATH}`;
  return `${configuredUrl.replace(/\/$/, "")}${STORE_API_PATH}`;
}

function asNumber(value, minorUnit = 2) {
  const number = Number(value);
  return Number.isFinite(number) ? number / 10 ** minorUnit : null;
}

function stripHtml(value = "") {
  return typeof value === "string"
    ? value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    : "";
}

function toStockStatus(product) {
  if (product.is_in_stock === true || product.stock_status === "instock") return "in-stock";
  if (product.is_in_stock === false || product.stock_status === "outofstock") return "out-of-stock";
  return null;
}

// Maps WooCommerce's public Store API response to the existing catalogue shape.
export function mapStoreProduct(product) {
  const prices = product.prices || {};
  const minorUnit = Number(prices.currency_minor_unit ?? 2);
  const regularPrice = asNumber(prices.regular_price ?? prices.price, minorUnit);
  const salePrice = asNumber(prices.sale_price, minorUnit);
  const images = Array.isArray(product.images)
    ? product.images.map((image) => image?.src || image?.thumbnail).filter(Boolean)
    : [];
  const categories = Array.isArray(product.categories) ? product.categories : [];

  return {
    id: product.id,
    name: product.name || "Untitled product",
    price: regularPrice,
    regularPrice,
    salePrice: salePrice && salePrice < regularPrice ? salePrice : null,
    saleStart: null,
    saleEnd: null,
    category: categories[0]?.name || "Stationery",
    categories: categories.map((category) => category.name).filter(Boolean),
    image: images[0] || null,
    hoverImage: images[1] || null,
    images,
    link: `/product/${product.slug || product.id}`,
    description: stripHtml(product.short_description || product.description),
    longDescription: stripHtml(product.description),
    stockStatus: toStockStatus(product),
    colors: [],
    isNewArrival: false,
    isBestSeller: false,
    createdAt: product.date_created || null,
    totalSold: product.total_sales ?? null,
  };
}

export function isWooStoreConfigured() {
  return Boolean(getStoreUrl());
}

export async function fetchStoreProducts({ signal } = {}) {
  const url = getStoreUrl();
  if (!url) return null;

  const requestUrl = new URL(url, window.location.origin);
  requestUrl.searchParams.set("per_page", "100");
  requestUrl.searchParams.set("catalog_visibility", "visible");

  const response = await fetch(requestUrl, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`WooCommerce Store API returned ${response.status}.`);

  const payload = await response.json();
  if (!Array.isArray(payload)) throw new Error("WooCommerce Store API returned an unexpected response.");
  return payload.map(mapStoreProduct).filter((product) => product.id != null);
}
