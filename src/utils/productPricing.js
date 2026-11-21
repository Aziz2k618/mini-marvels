/**
 * Shared product-pricing rules for the Mini Marvels frontend.
 *
 * `price` remains the regular/original price for backwards compatibility.
 * `regularPrice` is also accepted so WooCommerce data can map cleanly later.
 * A sale is active only when the sale price is valid and the optional dates
 * place the current moment inside the sale window.
 */

export function getNumericPrice(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (value === null || value === undefined || String(value).trim() === "") {
    return null;
  }

  const parsed = Number(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function getDateBoundary(value, endOfDay = false) {
  if (!value) return null;

  // Date-only values are interpreted in the visitor's local timezone.
  const dateOnly = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dateOnly) {
    const [, year, month, day] = dateOnly;
    const date = new Date(
      Number(year),
      Number(month) - 1,
      Number(day),
      endOfDay ? 23 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 999 : 0
    );

    // Reject impossible calendar dates such as 2026-02-31.
    if (
      date.getFullYear() !== Number(year) ||
      date.getMonth() !== Number(month) - 1 ||
      date.getDate() !== Number(day)
    ) {
      return Number.NaN;
    }

    return date.getTime();
  }

  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : Number.NaN;
}

export function getProductPricing(product, now = new Date()) {
  const regularPrice = getNumericPrice(
    product?.regularPrice ?? product?.price
  );
  const proposedSalePrice = getNumericPrice(product?.salePrice);

  const hasValidSalePrice =
    regularPrice !== null &&
    proposedSalePrice !== null &&
    proposedSalePrice > 0 &&
    proposedSalePrice < regularPrice;

  const saleStart = getDateBoundary(product?.saleStart, false);
  const saleEnd = getDateBoundary(product?.saleEnd, true);
  const nowTime = now instanceof Date ? now.getTime() : new Date(now).getTime();

  const startIsValid = saleStart === null || Number.isFinite(saleStart);
  const endIsValid = saleEnd === null || Number.isFinite(saleEnd);
  const insideSaleWindow =
    startIsValid &&
    endIsValid &&
    Number.isFinite(nowTime) &&
    (saleStart === null || nowTime >= saleStart) &&
    (saleEnd === null || nowTime <= saleEnd);

  const isOnSale = hasValidSalePrice && insideSaleWindow;
  const currentPrice = isOnSale ? proposedSalePrice : regularPrice;
  const discountPercent = isOnSale
    ? Math.round(((regularPrice - proposedSalePrice) / regularPrice) * 100)
    : 0;

  return {
    regularPrice,
    salePrice: hasValidSalePrice ? proposedSalePrice : null,
    currentPrice,
    isOnSale,
    discountPercent,
  };
}
