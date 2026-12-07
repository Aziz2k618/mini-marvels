import { Link } from "react-router-dom";
import { ArrowUpRight, Quote } from "lucide-react";
import { getFeaturedReviews } from "../../utils/reviewUtils";
import { useProducts } from "../../context/ProductContext";
import ReviewStars from "../ReviewStars/ReviewStars";
import "./CustomerReviewHighlights.css";

function CustomerReviewHighlights() {
  const { products } = useProducts();
  const featuredReviews = getFeaturedReviews(3);

  // Only genuine, approved reviews are shown. Empty data means this section stays hidden.
  if (!featuredReviews.length) return null;

  return (
    <section className="home-customer-reviews" data-reveal>
      <div className="home-customer-reviews-heading">
        <div>
          <span>WORDS FROM OUR CUSTOMERS</span>
          <h2>Little things, lovely <em>reviews.</em></h2>
          
        </div>
        <Link to="/shop">
          Explore the collection <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="home-customer-reviews-grid">
        {featuredReviews.map((review) => {
          const product = products.find(
            (item) => String(item.id) === String(review.productId)
          );

          return (
            <article className="home-customer-review-card" key={review.id} data-reveal="fade">
              <Quote className="home-customer-review-quote" size={22} />
              <ReviewStars rating={review.rating} size={14} />
              {review.title && <h3>{review.title}</h3>}
              <p>{review.comment}</p>
              <div className="home-customer-review-author">
                <strong>{review.customerName || "Mini Marvels customer"}</strong>
                <span>Customer review</span>
              </div>

              {product && (
                <Link to={product.link} className="home-review-product">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span>
                    <small>REVIEWED PRODUCT</small>
                    <strong>{product.name}</strong>
                  </span>
                  <ArrowUpRight size={15} />
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default CustomerReviewHighlights;
