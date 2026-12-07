import { useState } from "react";
import { MessageSquareText, Send, ShieldCheck, Star } from "lucide-react";
import { getProductReviewSummary, savePendingReviewSubmission } from "../../utils/reviewUtils";
import ReviewStars from "../ReviewStars/ReviewStars";
import "./ProductReviews.css";

function formatReviewDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function ProductReviews({ productId, productName }) {
  const { reviews, count, average } = getProductReviewSummary(productId);
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [notice, setNotice] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setNotice(null);

    if (!rating) {
      setNotice({ type: "error", text: "Please select a star rating before submitting." });
      return;
    }

    try {
      savePendingReviewSubmission({
        productId,
        productName,
        customerName,
        rating,
        comment,
      });
      setCustomerName("");
      setRating(0);
      setComment("");
      setNotice({
        type: "success",
        text: "Thank you! Your review has been saved on this device and is awaiting approval.",
      });
    } catch (error) {
      setNotice({ type: "error", text: error.message || "Your review could not be saved." });
    }
  };

  return (
    <section className="product-reviews" id="product-reviews" data-reveal>
      <div className="product-reviews-header">
        <div>
          <span className="product-reviews-eyebrow">CUSTOMER FEEDBACK</span>
          <h2>Reviews & Ratings</h2>
          
        </div>
        <a className="product-reviews-write-link" href="#write-product-review">
          <MessageSquareText size={16} /> Write a review
        </a>
      </div>

      <div className="product-reviews-summary">
        <div className="product-reviews-score">
          <strong>{count ? average.toFixed(1) : "—"}</strong>
          {count > 0 ? (
            <ReviewStars rating={average} size={17} />
          ) : (
            <span className="product-reviews-no-rating">Not rated yet</span>
          )}
          <span>{count} {count === 1 ? "published review" : "published reviews"}</span>
        </div>
        <div className="product-reviews-summary-note">
          <ShieldCheck size={19} />
          <span>Reviews are checked before they are shown publicly.</span>
        </div>
      </div>

      {reviews.length > 0 ? (
        <div className="product-review-list">
          {reviews.map((review) => (
            <article className="product-review-item" key={review.id} data-reveal="fade">
              <div className="product-review-item-top">
                <div>
                  <strong>{review.customerName || "Mini Marvels customer"}</strong>
                </div>
                <time dateTime={review.date || undefined}>{formatReviewDate(review.date)}</time>
              </div>
              <ReviewStars rating={review.rating} size={14} />
              {review.title && <h3>{review.title}</h3>}
              <p>{review.comment}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="product-reviews-empty">
          <span><MessageSquareText size={21} /></span>
          <div>
            <strong>No reviews yet</strong>
            <p>Be the first to share your experience with this product.</p>
          </div>
        </div>
      )}

      <form className="product-review-form" id="write-product-review" onSubmit={handleSubmit}>
        <div className="product-review-form-heading">
          <span>SHARE YOUR EXPERIENCE</span>
          <h3>Write a review</h3>
        </div>

        <label className="product-review-rating-label">Your rating</label>
        <div className="product-review-rating-input" role="radiogroup" aria-label="Choose a rating from 1 to 5 stars">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              type="button"
              key={value}
              className={value <= rating ? "active" : ""}
              onClick={() => setRating(value)}
              role="radio"
              aria-checked={rating === value}
              aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
            >
              <Star size={23} fill={value <= rating ? "currentColor" : "none"} />
            </button>
          ))}
          <span>{rating ? `${rating} out of 5` : "Select a rating"}</span>
        </div>

        <div className="product-review-form-fields">
          <label>
            <span>Your name</span>
            <input
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Enter your name"
              maxLength={60}
              required
            />
          </label>
          <label>
            <span>Your review</span>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder={`What did you think of the ${productName}?`}
              rows={4}
              maxLength={700}
              required
            />
          </label>
        </div>

        {notice && (
          <p className={`product-review-notice ${notice.type}`} role="status">
            {notice.text}
          </p>
        )}

        <button className="product-review-submit" type="submit">
          Submit review <Send size={15} />
        </button>
      </form>
    </section>
  );
}

export default ProductReviews;
