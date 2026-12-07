import { Link } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";

import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShoppingBag,
  Backpack,
  CupSoda,
  Palette,
  PenLine,
  BriefcaseBusiness,
  Truck,
  MessageCircle,
  ClipboardCheck,
} from "lucide-react";

import ProductCard from "../../components/ProductCard/ProductCard";
import CustomerReviewHighlights from "../../components/CustomerReviewHighlights/CustomerReviewHighlights";
import useMmScrollParallax from "../../hooks/useMmScrollParallax";

// =========================
// IMAGE IMPORTS
// =========================

import heroImage from "../../assets/Hero-image.jpeg";

// Category images
import bagImage from "../../assets/categories/Bag.jpeg";
import pouchesImage from "../../assets/categories/Pouches.jpeg";
import lunchboxesImage from "../../assets/categories/Lunchboxes&Bottles.jpeg";
import artImage from "../../assets/categories/Art&Coloring.jpeg";
import writingImage from "../../assets/categories/WritingEssentials.jpeg";
import deskImage from "../../assets/categories/DeskAccessories.jpeg";

// Promotional images
import littleEssentialsImage from "../../assets/categories/LittleEssentials.jpeg";
import newToDiscoverImage from "../../assets/categories/NewToDiscover.jpeg";

import "./Home.css";

// =========================
// ANNOUNCEMENT MESSAGES
// =========================

const announcementMessages = [
  "Discover little things that inspire big creativity.",
  "Explore stationery essentials for every little moment.",
  "Find something special at Mini Marvels.",
];

// =========================
// COLLECTIONS
// =========================

const collections = [
  {
    title: "Bags",
    icon: Backpack,
    image: bagImage,
  },
  {
    title: "Pouches",
    icon: ShoppingBag,
    image: pouchesImage,
  },
  {
    title: "Lunchboxes & Bottles",
    icon: CupSoda,
    image: lunchboxesImage,
  },
  {
    title: "Art & Coloring",
    icon: Palette,
    image: artImage,
  },
  {
    title: "Writing Essentials",
    icon: PenLine,
    image: writingImage,
  },
  {
    title: "Desk Accessories",
    icon: BriefcaseBusiness,
    image: deskImage,
  },
];

// =========================
// HOME COMPONENT
// =========================

function Home() {
  const { products } = useProducts();
  const canvasRef = useMmScrollParallax();
  const trendingProducts = products.slice(0, 3);
  const popularProducts = products.slice(0, 4);

  const categoryAliases = {
    "Art & Crafts": "Art & Coloring",
    "Arts & Crafts": "Art & Coloring",
    Stationery: "Writing Essentials",
  };

  const categoryShelves = collections.map((collection) => ({
    ...collection,
    products: products.filter(
      (product) =>
        (categoryAliases[product.category] || product.category) === collection.title
    ),
  }));

  return (
    <main className="home mm-live-canvas" ref={canvasRef}>
      <div className="mm-margin-doodles" aria-hidden="true">
        <svg className="mm-margin-doodle mm-margin-doodle--star" viewBox="0 0 48 48" fill="none">
          <path d="M24 4.5 29.1 18.9 43.5 24 29.1 29.1 24 43.5 18.9 29.1 4.5 24 18.9 18.9 24 4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="38" cy="9" r="2.2" fill="currentColor" />
        </svg>
        <svg className="mm-margin-doodle mm-margin-doodle--clip" viewBox="0 0 52 58" fill="none">
          <path d="M31.5 13.5 17.2 27.8a8.2 8.2 0 0 0 11.6 11.6l14-14a12 12 0 0 0-17-17L10.4 23.4a15.6 15.6 0 0 0 22.1 22.1l10.2-10.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg className="mm-margin-doodle mm-margin-doodle--pencil" viewBox="0 0 64 38" fill="none">
          <path d="m8 26 25-19 9 12-25 19-9-12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="m8 26-3 10 12 2M33 7l9 12M15 32l25-19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m45 8 7-5M49 19l9 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mm-content-layer">
      {/* ANNOUNCEMENT BAR */}
      <div className="announcement-bar">
        <div className="announcement-track">
          {Array.from({ length: 5 }, (_, copy) => (
            <div
              className="announcement-group"
              key={copy}
              aria-hidden={copy !== 0}
            >
              {announcementMessages.map((message, index) => (
                <span className="announcement-message" key={index}>
                  <Sparkles size={14} />
                  {message}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* HERO */}
      <section
        className="hero"
        style={{ backgroundImage: `url("${heroImage}")` }}
      >
        <div className="hero-overlay" />
        <div className="hero-creative-accents" aria-hidden="true">
          <svg viewBox="0 0 340 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              className="hero-creative-orbit"
              d="M34 206C74 128 121 82 181 94C236 105 245 166 303 145"
              stroke="#718D76"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 10"
            />
            <path
              className="hero-creative-spark hero-creative-spark--large"
              d="M245 34L255 59L281 69L255 79L245 105L235 79L209 69L235 59L245 34Z"
              fill="#F2D27A"
              stroke="#A9853E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              className="hero-creative-spark hero-creative-spark--small"
              d="M92 52L99 69L116 76L99 83L92 100L85 83L68 76L85 69L92 52Z"
              fill="#D58C72"
              stroke="#A56C59"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <circle className="hero-creative-orb" cx="294" cy="218" r="8" fill="#718D76" />
            <circle className="hero-creative-orb hero-creative-orb--second" cx="52" cy="164" r="5" fill="#D58C72" />
          </svg>
        </div>

        <div className="hero-content">
          <span className="hero-label">WELCOME TO MINI MARVELS</span>

          <h1>
            Little Things.
            <span> Big Creativity.</span>
          </h1>

          <p>Creative stationery and everyday essentials for curious little minds.</p>

          <div className="hero-buttons">
            <Link to="/shop" className="hero-button primary">
              Shop Now <ArrowRight size={17} />
            </Link>

            <a href="#collections" className="hero-button secondary">
              Explore Collections
            </a>
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      {trendingProducts.length > 0 && (
        <section className="trending-strip" aria-label="Trending products" data-reveal="fade">
          <div className="trending-label">
            <span className="trending-dot" />
            <span>TRENDING</span>
          </div>

          <div className="trending-items">
            {trendingProducts.map((product) => (
              <Link
                to={product.link}
                className="trending-item"
                key={product.id}
                aria-label={`View ${product.name}`}
                title={product.name}
              >
                <img
                  className="trending-thumb"
                  src={product.image}
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span className="trending-name">{product.name}</span>
                <ArrowUpRight className="trending-arrow" size={14} />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CUSTOMER CARE / SERVICE BENEFITS */}
      <section className="home-service-strip" aria-label="Mini Marvels customer care" data-reveal="fade">
        <div className="home-service-item">
          <span className="home-service-icon"><Truck size={19} strokeWidth={1.8} /></span>
          <div>
            <h3>Delivery details</h3>
            <p>Confirm timing and charges with our team.</p>
          </div>
        </div>
        <div className="home-service-item">
          <span className="home-service-icon"><MessageCircle size={19} strokeWidth={1.8} /></span>
          <div>
            <h3>Personal order support</h3>
            <p>We're here for product and order questions.</p>
          </div>
        </div>
        <div className="home-service-item">
          <span className="home-service-icon"><ClipboardCheck size={19} strokeWidth={1.8} /></span>
          <div>
            <h3>Clear product details</h3>
            <p>Photos, descriptions and prices before you order.</p>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="collections-section" id="collections" data-reveal>
        <div className="section-heading">
          <span>EXPLORE OUR COLLECTIONS</span>
          <h2>
            Find Your <em>Favorites.</em>
          </h2>
          <p>Thoughtful finds for everyday creativity.</p>
        </div>

        <div className="collection-grid">
          {collections.map((collection) => {
            const Icon = collection.icon;

            return (
              <Link
                to={`/shop?category=${encodeURIComponent(collection.title)}`}
                className="collection-card"
                key={collection.title}
                style={{
                  "--collection-image": `url("${collection.image}")`,
                }}
              >
                <div className="collection-card-top">
                  <span className="collection-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="collection-card-bottom">
                  <div className="collection-card-copy">
                    <h3>{collection.title}</h3>
                  </div>

                  <span className="collection-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* POPULAR PICKS */}
      <section className="products-section" data-reveal>
        <div className="section-heading">
          <span>HANDPICKED FOR YOU</span>
          <h2>
            Popular <em>Picks.</em>
          </h2>
          <p>A few favourites from our collection.</p>
        </div>

        <div className="product-grid">
          {popularProducts.map((product, index) => (
            <div
              className="home-product-reveal"
              key={product.id}
              data-reveal="fade"
              style={{ "--reveal-delay": `${Math.min(index * 55, 330)}ms` }}
            >
              <ProductCard
                productId={product.id}
                totalSold={product.totalSold}
                name={product.name}
                price={product.price}
                regularPrice={product.regularPrice}
                salePrice={product.salePrice}
                saleStart={product.saleStart}
                saleEnd={product.saleEnd}
                category={product.category}
                image={product.image}
                hoverImage={product.hoverImage}
                link={product.link}
              />
            </div>
          ))}
        </div>

        <div className="view-all-products">
          <Link to="/shop">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* CATEGORY PRODUCT SHELVES */}
      <section className="home-category-shelves" data-reveal>
        {categoryShelves.map((category) => (
          <section className="home-category-shelf" key={category.title} data-reveal="fade">
            <div className="home-category-shelf-heading">
              <div>
                <h3>{category.title}</h3>
              </div>
            </div>

            {category.products.length > 0 ? (
              <div className="home-category-product-grid">
                {category.products.map((product, index) => (
                  <div
                    className="home-product-reveal"
                    key={product.id}
                    data-reveal="fade"
                    style={{ "--reveal-delay": `${Math.min(index * 55, 330)}ms` }}
                  >
                    <ProductCard
                      productId={product.id}
                      totalSold={product.totalSold}
                      name={product.name}
                      price={product.price}
                      regularPrice={product.regularPrice}
                      salePrice={product.salePrice}
                      saleStart={product.saleStart}
                      saleEnd={product.saleEnd}
                      category={product.category}
                      image={product.image}
                      hoverImage={product.hoverImage}
                      link={product.link}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="home-category-empty">
                <span className="home-category-empty-mark"><Sparkles size={17} /></span>
                <strong>More products coming soon.</strong>
              </div>
            )}
          </section>
        ))}
      </section>

      {/* CUSTOMER REVIEWS: appears only after approved reviews are added */}
      <CustomerReviewHighlights />

      {/* NEW ARRIVALS AND SPECIAL OFFERS */}
      <section className="promo-grid" data-reveal>
        <div
          className="promo-card new-arrivals"
          style={{ "--promo-image": `url("${littleEssentialsImage}")` }}
        >
          <div className="promo-card-content">
            <div className="promo-icon">
              <Sparkles size={22} />
            </div>

            <span>FRESH FINDS</span>
            <h2>Something New to Discover.</h2>
            <p>Fresh stationery for your next creative idea.</p>

            <Link to="/shop">
              Explore Shop <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div
          className="promo-card special-offers"
          style={{ "--promo-image": `url("${newToDiscoverImage}")` }}
        >
          <div className="promo-card-content">
            <div className="promo-icon">
              <ShoppingBag size={22} />
            </div>

            <span>MADE FOR EVERYDAY</span>
            <h2>Little Essentials. Big Smiles.</h2>
            <p>Everyday essentials, picked with care.</p>

            <Link to="/shop">
              Browse Collection <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT MINI MARVELS */}
      <section className="brand-section" data-reveal>
        <div className="brand-content">
          <span>MORE THAN JUST STATIONERY</span>

          <h2>
            Made for Little <em>Moments.</em>
          </h2>

          <p>Creative supplies and everyday essentials that make room for curiosity, imagination and little moments of joy.</p>

          <Link to="/about" className="brand-button">
            Discover Our Story <ArrowRight size={16} />
          </Link>
        </div>

        <div className="brand-highlights">
          <div className="highlight-card">
            <span>01</span>
            <div>
              <h3>Creative Finds</h3>
              <p>Space to make, draw and imagine.</p>
            </div>
          </div>

          <div className="highlight-card">
            <span>02</span>
            <div>
              <h3>Everyday Essentials</h3>
              <p>Thoughtful pieces for everyday routines.</p>
            </div>
          </div>

          <div className="highlight-card">
            <span>03</span>
            <div>
              <h3>Made for Little Moments</h3>
              <p>Small details that make days brighter.</p>
            </div>
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}

export default Home;
