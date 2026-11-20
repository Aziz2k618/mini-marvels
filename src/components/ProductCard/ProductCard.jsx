import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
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
  image,
  hoverImage,
  secondaryImage,
  images,
  link = "/shop",
}) {
  // Accept alternate product photos from any of the supported data fields.
  const alternateImage = hoverImage || secondaryImage || images?.[1];
  const formattedPrice = formatPrice(price);

  return (
    <article
      className={`mm-product-card${alternateImage ? " has-alternate-image" : ""}`}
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

      </Link>

      <div className="mm-product-card__body">
        <h3 className="mm-product-card__name">
          <Link to={link}>{name}</Link>
        </h3>

        <div className="mm-product-card__bottom">
          {formattedPrice && (
            <span className="mm-product-card__price">{formattedPrice}</span>
          )}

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
