import reviews from "../data/reviews";

const PENDING_REVIEWS_KEY = "mini-marvels-pending-reviews-v1";

function isValidRating(rating) {
  const value = Number(rating);
  return Number.isInteger(value) && value >= 1 && value <= 5;
}

export function getPublishedReviews() {
  return reviews
    .filter(
      (review) =>
        (review.status === "approved" || review.approved === true) &&
        isValidRating(review.rating) &&
        String(review.comment || "").trim().length > 0
    )
    .slice()
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
}

export function getProductReviews(productId) {
  return getPublishedReviews().filter(
    (review) => String(review.productId) === String(productId)
  );
}

export function getProductReviewSummary(productId) {
  const productReviews = getProductReviews(productId);
  const count = productReviews.length;
  const average = count
    ? productReviews.reduce((total, review) => total + Number(review.rating), 0) / count
    : 0;

  return {
    reviews: productReviews,
    count,
    average: Number(average.toFixed(1)),
  };
}

export function getFeaturedReviews(limit = 3) {
  const published = getPublishedReviews();
  const featured = published.filter((review) => review.featured === true);
  return (featured.length ? featured : published).slice(0, limit);
}

/**
 * Frontend-only review submission preview.
 * New entries are stored as pending on this browser and are NOT published.
 * Replace this local storage workflow with a moderated backend/WooCommerce
 * review endpoint before launching to real customers.
 */
export function savePendingReviewSubmission(review) {
  if (typeof window === "undefined") {
    throw new Error("Review submissions are only available in the browser.");
  }

  const rating = Number(review.rating);
  if (!isValidRating(rating)) {
    throw new Error("Please select a rating from 1 to 5 stars.");
  }

  const comment = String(review.comment || "").trim();
  const customerName = String(review.customerName || "").trim();
  if (!customerName || !comment) {
    throw new Error("Please enter your name and review message.");
  }

  let pending = [];
  try {
    pending = JSON.parse(window.localStorage.getItem(PENDING_REVIEWS_KEY) || "[]");
    if (!Array.isArray(pending)) pending = [];
  } catch {
    // Keep the empty fallback initialized above when stored data is invalid.
  }

  const submission = {
    ...review,
    id: `pending-${Date.now()}`,
    rating,
    customerName,
    comment,
    status: "pending",
    submittedAt: new Date().toISOString(),
  };

  pending.unshift(submission);
  window.localStorage.setItem(PENDING_REVIEWS_KEY, JSON.stringify(pending));
  return submission;
}
