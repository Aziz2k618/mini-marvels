import { Link } from "react-router-dom";
import products from "../../data/products";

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
} from "lucide-react";

import ProductCard from "../../components/ProductCard/ProductCard";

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
    description: "Everyday essentials for little adventures.",
    icon: Backpack,
    image: bagImage,
  },
  {
    title: "Pouches",
    description: "Keep little essentials neat and organized.",
    icon: ShoppingBag,
    image: pouchesImage,
  },
  {
    title: "Lunchboxes & Bottles",
    description: "Everyday companions for lunch and hydration.",
    icon: CupSoda,
    image: lunchboxesImage,
  },
  {
    title: "Art & Coloring",
    description: "Creative supplies for colorful ideas.",
    icon: Palette,
    image: artImage,
  },
  {
    title: "Writing Essentials",
    description: "Pens, pencils, notebooks, and more.",
    icon: PenLine,
    image: writingImage,
  },
  {
    title: "Desk Accessories",
    description: "Little essentials for a tidy creative space.",
    icon: BriefcaseBusiness,
    image: deskImage,
  },
];

// =========================
// HOME COMPONENT
// =========================

function Home() {
  const trendingProducts = products.slice(0, 3);
  const popularProducts = products.slice(0, 12);

  return (
    <main className="home">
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

        <div className="hero-content">
          <span className="hero-label">WELCOME TO MINI MARVELS</span>

          <h1>
            Little Things.
            <span> Big Creativity.</span>
          </h1>

          <p>
            From everyday essentials to creative supplies,
            discover stationery that makes every little
            moment more special.
          </p>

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
        <section className="trending-strip" aria-label="Trending products">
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

      {/* COLLECTIONS */}
      <section className="collections-section" id="collections">
        <div className="section-heading">
          <span>EXPLORE OUR COLLECTIONS</span>
          <h2>
            Find Your <em>Favorites.</em>
          </h2>
          <p>
            Explore creative supplies and everyday stationery
            essentials for every little moment.
          </p>
        </div>

        <div className="collection-grid">
          {collections.map((collection) => {
            const Icon = collection.icon;

            return (
              <Link
                to="/shop"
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
                    <p>{collection.description}</p>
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
      <section className="products-section">
        <div className="section-heading">
          <span>HANDPICKED FOR YOU</span>
          <h2>
            Popular <em>Picks.</em>
          </h2>
          <p>Some little favorites worth adding to your collection.</p>
        </div>

        <div className="product-grid">
          {popularProducts.map((product) => (
            <ProductCard
              key={product.id}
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
          ))}
        </div>

        <div className="view-all-products">
          <Link to="/shop">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* NEW ARRIVALS AND SPECIAL OFFERS */}
      <section className="promo-grid">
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
            <p>
              Explore our collection and find your next
              stationery favorite.
            </p>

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
            <p>
              Discover useful and creative essentials
              for everyday moments.
            </p>

            <Link to="/shop">
              Browse Collection <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT MINI MARVELS */}
      <section className="brand-section">
        <div className="brand-content">
          <span>MORE THAN JUST STATIONERY</span>

          <h2>
            Made for Little <em>Moments.</em>
          </h2>

          <p>
            At Mini Marvels, we believe the little things
            can inspire big ideas. From creative supplies
            to everyday essentials, we bring together
            stationery that makes ordinary moments
            a little more special.
          </p>

          <Link to="/about" className="brand-button">
            Discover Our Story <ArrowRight size={16} />
          </Link>
        </div>

        <div className="brand-highlights">
          <div className="highlight-card">
            <span>01</span>
            <div>
              <h3>Creative Finds</h3>
              <p>Supplies that encourage imagination and creativity.</p>
            </div>
          </div>

          <div className="highlight-card">
            <span>02</span>
            <div>
              <h3>Everyday Essentials</h3>
              <p>Useful little things for school and everyday life.</p>
            </div>
          </div>

          <div className="highlight-card">
            <span>03</span>
            <div>
              <h3>Made for Little Moments</h3>
              <p>Thoughtful finds for creative everyday experiences.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
