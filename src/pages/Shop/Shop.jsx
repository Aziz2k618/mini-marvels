import { useSearchParams } from "react-router-dom";
import { FiGrid, FiEdit3, FiBookOpen } from "react-icons/fi";

import "./Shop.css";
import ProductCard from "../../components/ProductCard/ProductCard";
import products from "../../data/products";
import EmptyState from "../../components/EmptyState/EmptyState";

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "All";
  const searchQuery = searchParams.get("search") || "";

  // Support the older URL spelling while matching the current product data.
  const normalizedCategory =
    activeCategory === "Arts & Crafts" ? "Art & Crafts" : activeCategory;

  const normalizedSearch = searchQuery.trim().toLowerCase();

  // Filter products by category and search query.
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      normalizedCategory === "All" || product.category === normalizedCategory;

    const matchesSearch =
      !normalizedSearch ||
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.category.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  const updateCategory = (category) => {
    if (category === "All") {
      // Preserve an active search query when clearing the category filter.
      setSearchParams(searchQuery ? { search: searchQuery } : {});
      return;
    }

    setSearchParams({
      category,
      ...(searchQuery ? { search: searchQuery } : {}),
    });
  };

  return (
    <main className="shop">
      {/* SHOP HEADER */}
      <section className="shop-header">
        <span>OUR COLLECTION</span>

        <h1>
          {searchQuery ? `Search results for "${searchQuery}"` : "Shop Everything"}
        </h1>

        <p>
          {searchQuery
            ? "Showing products matching your search."
            : "Explore our collection of creative stationery and supplies made for everyday imagination."}
        </p>
      </section>

      <section className="shop-products">
        {/* CATEGORY FILTERS */}
        {!searchQuery && (
          <div
            className="shop-filters"
            aria-label="Filter products by category"
          >
            <button
              type="button"
              className={normalizedCategory === "All" ? "active" : ""}
              onClick={() => updateCategory("All")}
              aria-pressed={normalizedCategory === "All"}
            >
              <FiGrid aria-hidden="true" />
              <span>All</span>
            </button>

            <button
              type="button"
              className={normalizedCategory === "Art & Crafts" ? "active" : ""}
              onClick={() => updateCategory("Art & Crafts")}
              aria-pressed={normalizedCategory === "Art & Crafts"}
            >
              <FiEdit3 aria-hidden="true" />
              <span>Art &amp; Crafts</span>
            </button>

            <button
              type="button"
              className={normalizedCategory === "Stationery" ? "active" : ""}
              onClick={() => updateCategory("Stationery")}
              aria-pressed={normalizedCategory === "Stationery"}
            >
              <FiBookOpen aria-hidden="true" />
              <span>Stationery</span>
            </button>
          </div>
        )}

        {/* AUTOMATICALLY RESPONSIVE PRODUCT GRID */}
        <div className="shop-product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                hoverImage={product.hoverImage}
                link={product.link}
              />
            ))
          ) : (
            <div className="shop-empty-state">
              <EmptyState
                title="No products found"
                message="We couldn't find anything matching your search. Try another product name or category."
                buttonText="View All Products"
                buttonLink="/shop"
              />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Shop;
