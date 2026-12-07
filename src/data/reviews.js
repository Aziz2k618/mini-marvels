/**
 * Approved customer reviews for Mini Marvels.
 *
 * Add only genuine reviews after the store owner has checked them.
 * Review submissions from the frontend remain pending locally until a
 * moderation backend/WooCommerce review workflow is connected.
 *
 * {
 *   id: "review-001",
 *   productId: 1,
 *   customerName: "Customer name",
 *   rating: 5,
 *   title: "Optional review heading",
 *   comment: "Genuine customer review",
 *   date: "2026-11-21",
 *   status: "approved",
 *   featured: true
 * }
 */
const reviews = [
  {
    id: "review-001",
    productId: 1,
    customerName: "Customer name",
    rating: 5,
    title: "Optional review heading",
    comment: "Genuine customer review",
    date: "2026-11-21",
    status: "approved",
    featured: true
  }
];

export default reviews;
