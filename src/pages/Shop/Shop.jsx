import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FiFilter,
  FiSearch,
  FiRotateCcw,
  FiShoppingBag,
  FiEdit3,
  FiCoffee,
  FiBookOpen,
  FiBriefcase,
  FiMonitor,
  FiStar,
  FiClock,
  FiTag,
  FiX,
} from "react-icons/fi";

import "./Shop.css";
import ProductCard from "../../components/ProductCard/ProductCard";
import EmptyState from "../../components/EmptyState/EmptyState";
import { getProductPricing } from "../../utils/productPricing";
import { useProducts } from "../../context/ProductContext";
import useMmScrollParallax from "../../hooks/useMmScrollParallax";

// Sidebar labels map to the canonical category values stored in products.js.
// "Stationery" intentionally maps to "Writing Essentials".
const categories = [
  { label: "Bags", value: "Bags", icon: FiShoppingBag },
  { label: "Pouches", value: "Pouches", icon: FiBriefcase },
  {
    label: "Lunchboxes & Bottles",
    value: "Lunchboxes & Bottles",
    icon: FiCoffee,
  },
  { label: "Art & Coloring", value: "Art & Coloring", icon: FiEdit3 },
  { label: "Stationery", value: "Writing Essentials", icon: FiBookOpen },
  {
    label: "Desk Accessories",
    value: "Desk Accessories",
    icon: FiMonitor,
  },
];

// Support older product/category values without changing existing links.
const categoryAliases = {
  "Art & Crafts": "Art & Coloring",
  "Arts & Crafts": "Art & Coloring",
  Stationery: "Writing Essentials",
};

function getProductCategory(product) {
  return categoryAliases[product.category] || product.category;
}

function Shop() {
  const { products } = useProducts();
  const canvasRef = useMmScrollParallax();
  const [searchParams, setSearchParams] = useSearchParams();
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [availability, setAvailability] = useState("all");
  const [selectedColors, setSelectedColors] = useState([]);
  const [collectionFilter, setCollectionFilter] = useState("all");

  const searchQuery = searchParams.get("search") || "";
  const requestedCategory = searchParams.get("category") || "All";
  const normalizedRequestedCategory =
    categoryAliases[requestedCategory] || requestedCategory;

  const validCategoryValues = categories.map((category) => category.value);
  const activeCategory =
    normalizedRequestedCategory === "All" ||
    validCategoryValues.includes(normalizedRequestedCategory)
      ? normalizedRequestedCategory
      : "All";

  // Keep the shopper-facing label while retaining the internal category alias.
  const activeCategoryLabel =
    activeCategory === "All"
      ? "Shop Everything"
      : requestedCategory === "Stationery"
        ? "Stationery"
        : activeCategory;

  const categoryCounts = useMemo(
    () =>
      categories.reduce((counts, category) => {
        counts[category.value] = products.filter(
          (product) => getProductCategory(product) === category.value
        ).length;
        return counts;
      }, {}),
    [products]
  );

  // Color options are generated from actual product metadata. No colors are
  // guessed: add colors: ["Blue", "Pink"] to a product to show those filters.
  const colorCounts = useMemo(() => {
    const counts = {};

    products.forEach((product) => {
      const productColors = Array.isArray(product.colors) ? product.colors : [];
      [...new Set(productColors)].forEach((color) => {
        counts[color] = (counts[color] || 0) + 1;
      });
    });

    return counts;
  }, [products]);

  const colorOptions = Object.keys(colorCounts).sort((a, b) =>
    a.localeCompare(b)
  );

  const inventoryCounts = useMemo(
    () => ({
      inStock: products.filter((product) => product.stockStatus === "in-stock")
        .length,
      outOfStock: products.filter(
        (product) => product.stockStatus === "out-of-stock"
      ).length,
      unknown: products.filter(
        (product) => !["in-stock", "out-of-stock"].includes(product.stockStatus)
      ).length,
    }),
    [products]
  );

  // Collection counts follow the currently selected category. This keeps the
  // sidebar accurate: for example, a sale in Art & Coloring must not appear as
  // an available sale inside Stationery / Writing Essentials.
  const collectionCounts = useMemo(() => {
    const scopedProducts =
      activeCategory === "All"
        ? products
        : products.filter(
            (product) => getProductCategory(product) === activeCategory
          );

    return {
      newArrivals: scopedProducts.filter(
        (product) => product.isNewArrival === true
      ).length,
      bestSellers: scopedProducts.filter(
        (product) => product.isBestSeller === true
      ).length,
      onSale: scopedProducts.filter(
        (product) => getProductPricing(product).isOnSale
      ).length,
    };
  }, [activeCategory, products]);

  const updateSearchParam = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    const trimmedValue = value.trim();

    if (trimmedValue) nextParams.set(key, trimmedValue);
    else nextParams.delete(key);

    setSearchParams(nextParams, { replace: true });
  };

  const updateCategory = (categoryValue) => {
    const nextParams = new URLSearchParams(searchParams);

    if (categoryValue === "All") nextParams.delete("category");
    else {
      const selectedCategory = categories.find(
        (category) => category.value === categoryValue
      );
      nextParams.set("category", selectedCategory?.label || categoryValue);
    }

    // If the active collection has no products in the newly selected
    // category, clear that collection shortcut instead of leaving the shopper
    // on an empty result page.
    const nextCategoryProducts =
      categoryValue === "All"
        ? products
        : products.filter(
            (product) => getProductCategory(product) === categoryValue
          );

    const activeCollectionHasProducts =
      collectionFilter === "all" ||
      nextCategoryProducts.some((product) => {
        if (collectionFilter === "new-arrivals") {
          return product.isNewArrival === true;
        }
        if (collectionFilter === "best-sellers") {
          return product.isBestSeller === true;
        }
        if (collectionFilter === "on-sale") {
          return getProductPricing(product).isOnSale;
        }
        return true;
      });

    if (!activeCollectionHasProducts) setCollectionFilter("all");

    setSearchParams(nextParams);
    setFiltersOpen(false);
  };

  const toggleColor = (color) => {
    setSelectedColors((current) =>
      current.includes(color)
        ? current.filter((item) => item !== color)
        : [...current, color]
    );
  };

  const clearFilters = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("category");
    nextParams.delete("minPrice");
    nextParams.delete("maxPrice");
    setSearchParams(nextParams);

    setMinPrice("");
    setMaxPrice("");
    setAvailability("all");
    setSelectedColors([]);
    setCollectionFilter("all");
    setSortBy("featured");
  };

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const matchingProducts = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        getProductCategory(product) === activeCategory;

      const searchableText = [
        product.name,
        product.category,
        product.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !normalizedSearch || searchableText.includes(normalizedSearch);

      // Price filters use the active sale price when a product is discounted.
      const price = getProductPricing(product).currentPrice;
      const matchesMin =
        minPrice === "" || (price !== null && price >= Number(minPrice));
      const matchesMax =
        maxPrice === "" || (price !== null && price <= Number(maxPrice));

      const matchesAvailability =
        availability === "all" || product.stockStatus === availability;

      const productColors = Array.isArray(product.colors) ? product.colors : [];
      const matchesColor =
        selectedColors.length === 0 ||
        productColors.some((color) => selectedColors.includes(color));

      const matchesCollection =
        collectionFilter === "all" ||
        (collectionFilter === "new-arrivals" && product.isNewArrival === true) ||
        (collectionFilter === "best-sellers" && product.isBestSeller === true) ||
        (collectionFilter === "on-sale" && getProductPricing(product).isOnSale);

      return (
        matchesCategory &&
        matchesSearch &&
        matchesMin &&
        matchesMax &&
        matchesAvailability &&
        matchesColor &&
        matchesCollection
      );
    });

    if (sortBy === "price-low") {
      matchingProducts.sort(
        (a, b) =>
          (getProductPricing(a).currentPrice ?? 0) -
          (getProductPricing(b).currentPrice ?? 0)
      );
    } else if (sortBy === "price-high") {
      matchingProducts.sort(
        (a, b) =>
          (getProductPricing(b).currentPrice ?? 0) -
          (getProductPricing(a).currentPrice ?? 0)
      );
    } else if (sortBy === "name") {
      matchingProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "best-sellers") {
      matchingProducts.sort(
        (a, b) => Number(b.isBestSeller === true) - Number(a.isBestSeller === true)
      );
    } else if (sortBy === "newest") {
      matchingProducts.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    return matchingProducts;
  }, [
    activeCategory,
    searchQuery,
    minPrice,
    maxPrice,
    availability,
    selectedColors,
    collectionFilter,
    sortBy,
    products,
  ]);

  const hasActiveFilters =
    activeCategory !== "All" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    availability !== "all" ||
    selectedColors.length > 0 ||
    collectionFilter !== "all";

  const stockMetadataAvailable = inventoryCounts.inStock + inventoryCounts.outOfStock > 0;

  return (
    <main className="shop mm-live-canvas" ref={canvasRef}>
      <div className="mm-content-layer">
      <section className="shop-header" data-reveal="left">
        <span>OUR COLLECTION</span>
        <h1>
          {searchQuery ? `Search results for "${searchQuery}"` : activeCategoryLabel}
        </h1>
        <p>
          {searchQuery
            ? "Products matching your search."
            : activeCategory === "All"
              ? "Creative essentials for everyday inspiration."
              : `Explore our ${activeCategoryLabel.toLowerCase()} collection.`}
        </p>
      </section>

      <section className="shop-products" aria-label="Shop products">
        <div className="shop-toolbar" data-reveal="fade">
          <label className="shop-search" htmlFor="shop-search-input">
            <FiSearch aria-hidden="true" />
            <input
              id="shop-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => updateSearchParam("search", event.target.value)}
              placeholder="Search products..."
            />
          </label>

          <div className="shop-toolbar-actions">
            <button
              type="button"
              className="shop-mobile-filter-button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="shop-filter-sidebar"
            >
              <FiFilter aria-hidden="true" />
              {filtersOpen ? "Hide filters" : "Filters"}
            </button>

            <label className="shop-sort">
              <span>Sort by</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest first</option>
                <option value="best-sellers">Best sellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className="shop-layout">
          <aside
            id="shop-filter-sidebar"
            className={`shop-sidebar${filtersOpen ? " is-open" : ""}`}
            aria-label="Product filters"
          >
            <div className="shop-sidebar-heading">
              <h2>Filters</h2>
              <div className="shop-sidebar-heading-actions">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="shop-clear-filters"
                  >
                    <FiRotateCcw aria-hidden="true" /> Clear all
                  </button>
                )}
                <button
                  type="button"
                  className="shop-sidebar-close"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <FiX aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="shop-filter-section shop-category-filter-section">
              <h3>Categories</h3>
              <div className="shop-category-list">
                <button
                  type="button"
                  className={`shop-category-option${activeCategory === "All" ? " active" : ""}`}
                  onClick={() => updateCategory("All")}
                  aria-pressed={activeCategory === "All"}
                >
                  <span className="shop-category-name">All products</span>
                  <span className="shop-filter-count">{products.length}</span>
                </button>

                {categories.map(({ label, value, icon: Icon }) => {
                  const count = categoryCounts[value] || 0;

                  return (
                    <button
                      type="button"
                      key={value}
                      className={`shop-category-option${activeCategory === value ? " active" : ""}`}
                      onClick={() => updateCategory(value)}
                      disabled={count === 0}
                      aria-pressed={activeCategory === value}
                    >
                      <span className="shop-category-name">
                        <Icon aria-hidden="true" />
                        {label}
                      </span>
                      <span className="shop-filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="shop-filter-section">
              <h3>Price range</h3>
              <p className="shop-filter-help">Set the minimum and maximum price.</p>
              <div className="shop-price-inputs">
                <label>
                  <span>Min (Rs.)</span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="0"
                    value={minPrice}
                    onChange={(event) => setMinPrice(event.target.value)}
                  />
                </label>
                <label>
                  <span>Max (Rs.)</span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="No limit"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                  />
                </label>
              </div>
            </div>

            <div className="shop-filter-section">
              <h3>Availability</h3>
              <div className="shop-choice-list">
                <label className="shop-choice-option">
                  <input
                    type="radio"
                    name="availability"
                    value="all"
                    checked={availability === "all"}
                    onChange={() => setAvailability("all")}
                  />
                  <span>All availability</span>
                </label>
                <label className="shop-choice-option">
                  <input
                    type="radio"
                    name="availability"
                    value="in-stock"
                    checked={availability === "in-stock"}
                    onChange={() => setAvailability("in-stock")}
                  />
                  <span>In stock</span>
                  <small>{inventoryCounts.inStock}</small>
                </label>
                <label className="shop-choice-option">
                  <input
                    type="radio"
                    name="availability"
                    value="out-of-stock"
                    checked={availability === "out-of-stock"}
                    onChange={() => setAvailability("out-of-stock")}
                  />
                  <span>Out of stock</span>
                  <small>{inventoryCounts.outOfStock}</small>
                </label>
              </div>
              {!stockMetadataAvailable && (
                <p className="shop-filter-note">
                  Stock status will appear when it is added to each product.
                </p>
              )}
            </div>

            <div className="shop-filter-section">
              <h3>Color</h3>
              {colorOptions.length > 0 ? (
                <div className="shop-choice-list shop-color-list">
                  {colorOptions.map((color) => (
                    <label className="shop-choice-option" key={color}>
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(color)}
                        onChange={() => toggleColor(color)}
                      />
                      <span>{color}</span>
                      <small>{colorCounts[color]}</small>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="shop-filter-note">
                  Color choices will appear when product colors are added.
                </p>
              )}
            </div>

            <div className="shop-filter-section shop-highlight-filters">
              <h3>Shop by collection</h3>
              <button
                type="button"
                className={`shop-highlight-option${collectionFilter === "new-arrivals" ? " active" : ""}`}
                onClick={() =>
                  setCollectionFilter((current) =>
                    current === "new-arrivals" ? "all" : "new-arrivals"
                  )
                }
                aria-pressed={collectionFilter === "new-arrivals"}
              >
                <span><FiClock aria-hidden="true" /> New Arrivals</span>
                <small>{collectionCounts.newArrivals}</small>
              </button>
              <button
                type="button"
                className={`shop-highlight-option${collectionFilter === "best-sellers" ? " active" : ""}`}
                onClick={() =>
                  setCollectionFilter((current) =>
                    current === "best-sellers" ? "all" : "best-sellers"
                  )
                }
                aria-pressed={collectionFilter === "best-sellers"}
              >
                <span><FiStar aria-hidden="true" /> Best Sellers</span>
                <small>{collectionCounts.bestSellers}</small>
              </button>
              <button
                type="button"
                className={`shop-highlight-option shop-highlight-option--sale${collectionFilter === "on-sale" ? " active" : ""}`}
                onClick={() =>
                  setCollectionFilter((current) =>
                    current === "on-sale" ? "all" : "on-sale"
                  )
                }
                aria-pressed={collectionFilter === "on-sale"}
                disabled={collectionCounts.onSale === 0}
              >
                <span><FiTag aria-hidden="true" /> On Sale</span>
                <small>{collectionCounts.onSale}</small>
              </button>
              {collectionCounts.newArrivals === 0 &&
                collectionCounts.bestSellers === 0 &&
                collectionCounts.onSale === 0 && (
                <p className="shop-filter-note">
                  {activeCategory === "All"
                    ? "Add sale prices, new-arrival flags or bestseller flags in products.js to enable these collections."
                    : "No featured collections are available in this category. Choose All products to browse every collection."}
                </p>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="shop-clear-bottom"
                onClick={clearFilters}
              >
                <FiRotateCcw aria-hidden="true" /> Reset filters
              </button>
            )}
          </aside>

          <div className="shop-results" data-reveal>
            <div className="shop-results-heading">
              <p>
                <strong>{filteredProducts.length}</strong>{" "}
                {filteredProducts.length === 1 ? "product" : "products"} found
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="shop-clear-inline"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="shop-product-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <div
                    className="shop-product-reveal"
                    key={product.id}
                    style={{ "--shop-card-delay": `${Math.min(index * 55, 330)}ms` }}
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
                      image={product.image}
                      hoverImage={product.hoverImage}
                      link={product.link}
                    />
                  </div>
                ))
              ) : (
                <div className="shop-empty-state">
                  <EmptyState
                    title="No products found"
                    message="Try another search or adjust your filters. Some filters may need more product details before they return results."
                    buttonText="View All Products"
                    buttonLink="/shop"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}

export default Shop;
