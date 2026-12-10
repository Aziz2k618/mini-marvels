import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  PackageCheck,
  ShoppingCart,
  ShoppingBag,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";

import ProductCard from "../../components/ProductCard/ProductCard";
import { getProductPricing } from "../../utils/productPricing";
import { getProductReviewSummary } from "../../utils/reviewUtils";
import ReviewStars from "../../components/ReviewStars/ReviewStars";
import ProductReviews from "../../components/ProductReviews/ProductReviews";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";
import "./ProductDetails.css";

// Maximum gallery size includes the primary product image.
export const MAX_PRODUCT_IMAGES = 6;

function getProductGallery(product) {
  if (!product) return [];

  // `image` remains the primary image for backwards compatibility.
  // Add extra photos in product.images: [photoTwo, photoThree, ...].
  const candidates = [
    product.image,
    ...(Array.isArray(product.images) ? product.images : []),
    product.hoverImage,
    product.secondaryImage,
  ];

  const seen = new Set();

  return candidates
    .map((entry) => {
      if (typeof entry === "string") {
        return { src: entry, alt: "" };
      }

      if (entry && typeof entry === "object") {
        return {
          src: entry.src || entry.url || "",
          alt: entry.alt || "",
        };
      }

      return null;
    })
    .filter((entry) => {
      if (!entry?.src || seen.has(entry.src)) return false;
      seen.add(entry.src);
      return true;
    })
    .slice(0, MAX_PRODUCT_IMAGES)
    .map((entry, index) => ({
      ...entry,
      alt: entry.alt || `${product.name} - image ${index + 1}`,
    }));
}

function formatPrice(value) {
  if (value === null || value === undefined || value === "") return "";

  return `Rs. ${new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 2,
  }).format(value)}`;
}

function formatDate(value) {
  if (!value) return "";

  // Parse date-only values as local dates to avoid timezone day shifts.
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const date = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const product = products.find((item) => item.link === `/product/${slug}`);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  const [cartNotice, setCartNotice] = useState("");
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const { addToCart } = useCart();

  const galleryImages = useMemo(() => getProductGallery(product), [product]);
  const activeImage = galleryImages[activeImageIndex] || galleryImages[0];
  const pricing = useMemo(() => getProductPricing(product), [product]);
  const reviewSummary = product
    ? getProductReviewSummary(product.id)
    : { count: 0, average: 0 };

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    const categoryAliases = {
      "Art & Crafts": "Art & Coloring",
      "Arts & Crafts": "Art & Coloring",
      Stationery: "Writing Essentials",
    };
    const currentCategory = categoryAliases[product.category] || product.category;

    // Prefer products from the same category. If that category has fewer than
    // four products, fill the row with other products rather than leaving it sparse.
    const sameCategory = products.filter((item) => {
      const itemCategory = categoryAliases[item.category] || item.category;
      return item.id !== product.id && itemCategory === currentCategory;
    });
    const otherProducts = products.filter(
      (item) =>
        item.id !== product.id &&
        !sameCategory.some((related) => related.id === item.id)
    );

    return [...sameCategory, ...otherProducts].slice(0, 4);
  }, [product]);

  useEffect(() => {
    setActiveImageIndex(0);
    setIsImageViewerOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!isImageViewerOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsImageViewerOpen(false);
      if (event.key === "ArrowRight") {
        setActiveImageIndex((current) => (current + 1) % galleryImages.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveImageIndex(
          (current) => (current - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isImageViewerOpen, galleryImages.length]);

  if (!product) {
    return (
      <main className="product-not-found">
        <div className="product-not-found-card">
          <span className="product-not-found-icon">
            <ImageIcon size={25} />
          </span>
          <h1>Product not found</h1>
          <p>We couldn't find that product. It may have been moved or removed.</p>
          <Link to="/shop" className="product-back-link">
            <ArrowLeft size={16} /> Back to shop
          </Link>
        </div>
      </main>
    );
  }

  const currentPrice = pricing.currentPrice;
  const regularPrice = pricing.regularPrice;
  const stockStatus = product.stockStatus;
  const totalSold = Number(product.totalSold);
  const showSoldCount = Number.isFinite(totalSold) && totalSold >= 25;
  const isOutOfStock = stockStatus === "out-of-stock";
  const isInStock = stockStatus === "in-stock";
  const stockLabel = isInStock
    ? "In stock"
    : isOutOfStock
      ? "Out of stock"
      : "Stock status not updated";
  const saleEndLabel = pricing.isOnSale ? formatDate(product.saleEnd) : "";
  const productColors = Array.isArray(product.colors) ? product.colors : [];
  const productFeatures = Array.isArray(product.features) ? product.features : [];
  const extendedDescription = product.longDescription || product.details;
  const productSpecifications =
    product.specifications && typeof product.specifications === "object"
      ? Object.entries(product.specifications)
      : [];
  const hasExtendedInformation = Boolean(
    extendedDescription || productSpecifications.length > 0
  );

  const handleAddToCart = async () => {
    try {
      setCartNotice("");
      setIsAddingToCart(true);
      await addToCart(product);
      setCartNotice(`${product.name} has been added to your bag.`);
    } catch (error) {
      setCartNotice(error.message || "This product could not be added.");
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    try {
      setCartNotice("");
      await addToCart(product);
      navigate("/checkout");
    } catch (error) {
      setCartNotice(error.message || "This product could not be added.");
    }
  };

  const goToImage = (direction) => {
    setActiveImageIndex(
      (current) => (current + direction + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <main className="product-details-page">
      <nav className="product-breadcrumbs" aria-label="Breadcrumb" data-reveal="fade">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span className="product-breadcrumb-current" aria-current="page">
          {product.name}
        </span>
      </nav>

      <section className="product-details-layout" data-reveal>
        <div
          className={`product-gallery${galleryImages.length <= 1 ? " single-image" : ""}`}
          aria-label={`${product.name} product photos`}
        >
          {galleryImages.length > 1 && (
            <div className="product-gallery-thumbnails" aria-label="Choose product photo">
              {galleryImages.map((photo, index) => (
                <button
                  type="button"
                  key={`${photo.src}-${index}`}
                  className={`product-gallery-thumbnail${index === activeImageIndex ? " active" : ""}`}
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`Show product image ${index + 1}`}
                  aria-pressed={index === activeImageIndex}
                >
                  <img src={photo.src} alt="" loading="lazy" draggable="false" />
                </button>
              ))}
            </div>
          )}

          <div className="product-gallery-stage">
            {pricing.isOnSale && (
              <span className="product-gallery-sale-badge">
                SALE · {pricing.discountPercent}% OFF
              </span>
            )}

            {activeImage ? (
              <button
                type="button"
                className="product-gallery-main-image"
                onClick={() => setIsImageViewerOpen(true)}
                aria-label="Open larger product image"
              >
                <img
                  key={activeImage.src}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  loading="eager"
                  decoding="async"
                  draggable="false"
                />
                <span className="product-gallery-zoom-hint">
                  <ZoomIn size={15} /> View image
                </span>
              </button>
            ) : (
              <div className="product-gallery-placeholder">
                <ImageIcon size={42} />
                <span>Product image coming soon</span>
              </div>
            )}

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  className="product-gallery-nav product-gallery-nav-prev"
                  onClick={() => goToImage(-1)}
                  aria-label="Previous product image"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="product-gallery-nav product-gallery-nav-next"
                  onClick={() => goToImage(1)}
                  aria-label="Next product image"
                >
                  <ChevronRight size={20} />
                </button>
                <span className="product-gallery-count">
                  {activeImageIndex + 1} / {galleryImages.length}
                </span>
              </>
            )}
          </div>

          {galleryImages.length > 1 && (
            <p className="product-gallery-caption">{String(activeImageIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</p>
          )}
        </div>

        <div className="product-details-info">
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="product-details-category"
          >
            {product.category}
            <ArrowUpRight size={13} />
          </Link>

          <h1>{product.name}</h1>

          <div
            className={`product-stock-status ${isInStock ? "in-stock" : isOutOfStock ? "out-of-stock" : "unknown"}`}
            role="status"
          >
            <span className="product-stock-dot" />
            {stockLabel}
          </div>

          {(reviewSummary.count > 0 || showSoldCount) && (
            <div className="product-details-social-proof">
              {reviewSummary.count > 0 && (
                <a href="#product-reviews" className="product-details-rating-link">
                  <ReviewStars rating={reviewSummary.average} size={14} />
                  <strong>{reviewSummary.average.toFixed(1)}</strong>
                  <span>({reviewSummary.count} {reviewSummary.count === 1 ? "review" : "reviews"})</span>
                </a>
              )}
              {showSoldCount && (
                <span className="product-details-sold-count">
                  <PackageCheck size={14} /> {totalSold.toLocaleString("en-PK")} sold
                </span>
              )}
            </div>
          )}

          <div className={`product-details-pricing${pricing.isOnSale ? " is-on-sale" : ""}`}>
            <div className="product-details-price-row">
              <p className="product-details-price">{formatPrice(currentPrice)}</p>
              {pricing.isOnSale && (
                <>
                  <del className="product-details-regular-price">
                    {formatPrice(regularPrice)}
                  </del>
                  <span className="product-details-discount">
                    {pricing.discountPercent}% OFF
                  </span>
                </>
              )}
            </div>
            {pricing.isOnSale && saleEndLabel && (
              <p className="product-sale-note">Offer ends {saleEndLabel}</p>
            )}
          </div>

          {product.description && (
            <p className="product-details-description">{product.description}</p>
          )}

          {productColors.length > 0 && (
            <div className="product-details-colors">
              <h2>Available colors</h2>
              <div className="product-color-list">
                {productColors.map((color) => (
                  <span className="product-color-chip" key={color}>
                    <Check size={12} /> {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          {productFeatures.length > 0 && (
            <div className="product-details-features">
              <h2>Product highlights</h2>
              <ul>
                {productFeatures.map((feature, index) => (
                  <li key={`${feature}-${index}`}>
                    <Check size={15} /> <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-order-actions">
            <button
              type="button"
              className={`product-buy-now${isOutOfStock ? " is-disabled" : ""}`}
              onClick={handleBuyNow}
              disabled={isOutOfStock}
              aria-disabled={isOutOfStock}
            >
              <ShoppingBag size={19} />
              <span>{isOutOfStock ? "Out of Stock" : "Buy Now"}</span>
            </button>

            <button
              type="button"
              className="product-add-to-cart"
              onClick={handleAddToCart}
              disabled={isOutOfStock || isAddingToCart}
            >
              <ShoppingCart size={18} />
              <span>{isAddingToCart ? "Adding…" : "Add to Cart"}</span>
            </button>
          </div>

          {cartNotice && (
            <p className={`product-cart-notice${isOutOfStock ? " is-error" : ""}`} role="status">
              {cartNotice}
              {!isOutOfStock && <Link to="/cart">View bag</Link>}
            </p>
          )}

        </div>
      </section>

      {hasExtendedInformation && (
        <section className="product-information-section" data-reveal>
          <div className="product-information-heading">
            <span>THE DETAILS</span>
            <h2>A little more to know</h2>
          </div>
          <div className="product-information-content">
            <div className="product-information-copy">
              {extendedDescription && (
                <>
                  <h3>About this product</h3>
                  <p>{extendedDescription}</p>
                </>
              )}
              {productSpecifications.length > 0 && (
                <dl className="product-specifications">
                  {productSpecifications.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{String(value)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <div className="product-information-side">
              <span className="product-information-mark"><Sparkles size={18} /></span>
              <div>
                <h3>Picked for little moments</h3>
                <p>Discover more creative and everyday essentials in our collection.</p>
                <Link to="/shop">
                  Explore the shop <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <ProductReviews key={product.id} productId={product.id} productName={product.name} />

      {relatedProducts.length > 0 && (
        <section className="related-products" data-reveal>
          <div className="related-products-header">
            <div>
              <span>KEEP EXPLORING</span>
              <h2>You may also like</h2>
            </div>
            <Link to="/shop" className="related-view-all">
              View all products <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="related-products-grid">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                productId={relatedProduct.id}
                totalSold={relatedProduct.totalSold}
                name={relatedProduct.name}
                price={relatedProduct.price}
                regularPrice={relatedProduct.regularPrice}
                salePrice={relatedProduct.salePrice}
                saleStart={relatedProduct.saleStart}
                saleEnd={relatedProduct.saleEnd}
                image={relatedProduct.image}
                hoverImage={relatedProduct.hoverImage}
                images={relatedProduct.images}
                link={relatedProduct.link}
              />
            ))}
          </div>
        </section>
      )}

      {isImageViewerOpen && activeImage && (
        <div
          className="product-image-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} image viewer`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsImageViewerOpen(false);
          }}
        >
          <button
            type="button"
            className="product-image-viewer-close"
            onClick={() => setIsImageViewerOpen(false)}
            aria-label="Close image viewer"
          >
            <X size={23} />
          </button>

          {galleryImages.length > 1 && (
            <button
              type="button"
              className="product-image-viewer-nav prev"
              onClick={() => goToImage(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft size={27} />
            </button>
          )}

          <img src={activeImage.src} alt={activeImage.alt} />

          {galleryImages.length > 1 && (
            <button
              type="button"
              className="product-image-viewer-nav next"
              onClick={() => goToImage(1)}
              aria-label="Next image"
            >
              <ChevronRight size={27} />
            </button>
          )}

          <span className="product-image-viewer-counter">
            {activeImageIndex + 1} of {galleryImages.length}
          </span>
        </div>
      )}
    </main>
  );
}


export default ProductDetails;
