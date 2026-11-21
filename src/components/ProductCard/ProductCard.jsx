import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getProductPricing } from "../../utils/productPricing";
import "./ProductCard.css";

function formatPrice(price) {
  if (price === null || price === undefined || price === "") return "";

  if (typeof price === "number") {
    return `Rs. ${new Intl.NumberFormat("en-PK").format(price)}`;
  }

  const value = String(price).trim();
  if (/^rs\.?\s*/i.test(value)) return value;

  if (/^\d/.test(value)) {
    const numericPart = Number(value.replace(/[^0-9.]/g, ""));
    if (Number.isFinite(numericPart)) {
      const suffix = value.replace(/^[0-9,.]+/, "");
      return `Rs. ${new Intl.NumberFormat("en-PK").format(numericPart)}${suffix}`;
    }
  }

  return value;
}

function ProductCard({
  name,
  price,
  regularPrice,
  salePrice,
  saleStart,
  saleEnd,
  image,
  hoverImage,
  secondaryImage,
  images,
  link = "/shop",
}) {
  const alternateImage = hoverImage || secondaryImage || images?.[1];
  const pricing = getProductPricing({
    price,
    regularPrice,
    salePrice,
    saleStart,
    saleEnd,
  });

  const formattedCurrentPrice = formatPrice(pricing.currentPrice);
  const formattedRegularPrice = pricing.isOnSale
    ? formatPrice(pricing.regularPrice)
    : "";

  return (
    <article
      className={`mm-product-card${alternateImage ? " has-alternate-image" : ""}${pricing.isOnSale ? " is-on-sale" : ""}`}
    >
      <Link
        to={link}
        className="mm-product-card__visual"
        aria-label={`Explore ${name || "product"}`}
      >
        {image && (
          <img
            className="mm-product-card__image mm-product-card__image--primary"
            src={image}
            alt={name || "Stationery product"}
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        )}

        {alternateImage && (
          <img
            className="mm-product-card__image mm-product-card__image--alternate"
            src={alternateImage}
            alt={`${name || "Product"} alternate view`}
            loading="lazy"
            decoding="async"
            draggable="false"
            aria-hidden="true"
          />
        )}

        {pricing.isOnSale && (
          <span className="mm-product-card__sale-badge">
            SALE · {pricing.discountPercent}% OFF
          </span>
        )}
      </Link>

      <div className="mm-product-card__body">
        <h3 className="mm-product-card__name">
          <Link to={link}>{name}</Link>
        </h3>

        <div className="mm-product-card__bottom">
          <div className={`mm-product-card__pricing${pricing.isOnSale ? " is-on-sale" : ""}`}>
            {formattedCurrentPrice && (
              <span className="mm-product-card__price">
                {formattedCurrentPrice}
              </span>
            )}

            {pricing.isOnSale && formattedRegularPrice && (
              <del className="mm-product-card__regular-price">
                {formattedRegularPrice}
              </del>
            )}
          </div>

          <Link className="mm-product-card__details" to={link}>
            <span>Explore</span>
            <ArrowUpRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
