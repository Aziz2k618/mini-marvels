
import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Search, Menu, X, ShoppingBag, UserRound } from "lucide-react";
import { useCart } from "../../context/useCart";
import { useProducts } from "../../context/useProducts";
import miniMarvelsLogo from "../../assets/Logo.png";

import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const { cartCount } = useCart();
  const { products } = useProducts();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategory = new URLSearchParams(location.search).get("category");

  const searchResults = products.filter((product) => {
    const query = searchQuery.toLowerCase().trim();

    if (!query) return false;

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <header className={`navbar ${isMenuOpen ? "menu-open" : ""}`}>

      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu} aria-label="Mini Marvels home">
          <img
            className="navbar-logo-image"
            src={miniMarvelsLogo}
            alt=""
            aria-hidden="true"
          />
          <span className="navbar-logo-name">Mini Marvels</span>
        </Link>

        {/* Navigation */}
        <nav className={`nav-links ${isMenuOpen ? "open" : ""}`}>

          <NavLink
            to="/"
            end
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <Link
            to="/shop"
            className={
              location.pathname === "/shop" &&
              !activeCategory &&
              !location.search.includes("search=")
                ? "active"
                : ""
            }
            onClick={closeMenu}
          >
            Shop
          </Link>

          <Link
            to="/shop?category=Art%20%26%20Crafts"
            className={
              location.pathname === "/shop" &&
              (activeCategory === "Art & Coloring" || activeCategory === "Art & Crafts")
                ? "active"
                : ""
            }
            onClick={closeMenu}
          >
            Art & Crafts
          </Link>

          <Link
            to="/shop?category=Stationery"
            className={
              location.pathname === "/shop" &&
              (activeCategory === "Stationery" || activeCategory === "Writing Essentials")
                ? "active"
                : ""
            }
            onClick={closeMenu}
          >
            Stationery
          </Link>

          <NavLink
            to="/about"
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={closeMenu}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={closeMenu}
          >
            Contact
          </NavLink>

          {/* Contact details will be connected after the client's business number is confirmed. */}
          <Link
            to="/contact"
            className="mobile-whatsapp-button"
            onClick={closeMenu}
          >
            <ShoppingBag size={18} />
            <span>Contact Mini Marvels</span>
          </Link>

        </nav>

        {/* Navbar Actions */}
        <div className="navbar-actions">

          <button
            className="search-button"
            onClick={() => {
              setIsSearchOpen((previous) => !previous);
              setIsMenuOpen(false);
            }}
            aria-label="Search products"
            aria-expanded={isSearchOpen}
          >
            <Search size={20} strokeWidth={2} />
          </button>

          <Link to="/cart" className="navbar-cart-button" aria-label={`Shopping bag, ${cartCount} items`}>
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="navbar-cart-count">{cartCount > 99 ? "99+" : cartCount}</span>}
          </Link>

          <Link to="/my-account" className="navbar-cart-button" aria-label="My account">
            <UserRound size={19} />
          </Link>

          <Link to="/contact" className="whatsapp-button">
            <span>Contact Us</span>
          </Link>

          <button
            className="menu-button"
            onClick={() => {
              setIsMenuOpen((previous) => !previous);
              setIsSearchOpen(false);
            }}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X size={24} strokeWidth={2} />
            ) : (
              <Menu size={24} strokeWidth={2} />
            )}
          </button>

        </div>

      </div>

      {/* Search Panel */}
      {isSearchOpen && (
        <div className="search-panel">

          <div className="search-panel-inner">

            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />

            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
            >
              <X size={20} />
            </button>

          </div>

          {searchQuery.trim() && (
            <div className="search-results">

              {searchResults.length > 0 ? (
                <>
                  {searchResults.slice(0, 4).map((product) => (
                    <Link
                      key={product.id}
                      to={product.link}
                      className="search-result"
                      onClick={closeSearch}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                      />

                      <div>
                        <span>{product.category}</span>
                        <h3>{product.name}</h3>
                        <p>Rs. {product.price}</p>
                      </div>
                    </Link>
                  ))}

                  <Link
                    to={`/shop?search=${encodeURIComponent(searchQuery.trim())}`}
                    className="search-see-more"
                    onClick={closeSearch}
                  >
                    See more results →
                  </Link>
                </>
              ) : (
                <p className="search-no-results">
                  No products found. Try another search.
                </p>
              )}

            </div>
          )}

        </div>
      )}

    </header>
  );
}

export default Navbar;
