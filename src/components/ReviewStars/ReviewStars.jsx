import { Star } from "lucide-react";
import "./ReviewStars.css";

function ReviewStars({ rating = 0, size = 15, showEmpty = true }) {
  const roundedRating = Math.round(Number(rating) || 0);

  return (
    <span
      className="mm-review-stars"
      role="img"
      aria-label={`${Number(rating || 0).toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          strokeWidth={1.8}
          className={star <= roundedRating ? "is-filled" : ""}
          fill={star <= roundedRating || showEmpty ? "currentColor" : "none"}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export default ReviewStars;
