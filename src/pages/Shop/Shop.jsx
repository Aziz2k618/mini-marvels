
import "./Shop.css";
import ProductCard from "../../components/ProductCard/ProductCard";
import products from "../../data/products";
import { useSearchParams } from "react-router-dom";
import { FiGrid, FiEdit3, FiBookOpen } from "react-icons/fi";
import EmptyState from "../../components/EmptyState/EmptyState";

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "All";
  const searchQuery = searchParams.get("search") || "";

  // Filter products by category and search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="shop">

      {/* Shop Header */}
      <section className="shop-header">
        <span>OUR COLLECTION</span>

        <h1>
          {searchQuery
            ? `Search results for "${searchQuery}"`
            : "Shop Everything"}
        </h1>

        <p>
          {searchQuery
            ? "Showing products matching your search."
            : "Explore our collection of creative stationery and supplies made for everyday imagination."}
        </p>
      </section>

      <section className="shop-products">

        {/* Category Filters */}
        {!searchQuery && (
          <div className="shop-filters">

            <button
              className={activeCategory === "All" ? "active" : ""}
              onClick={() => setSearchParams({})}
            >
              <FiGrid />
              <span>All</span>
            </button>

            <button
              className={activeCategory === "Arts & Crafts" ? "active" : ""}
              onClick={() => setSearchParams({ category: "Arts & Crafts" })}
            >
              <FiEdit3 />
              <span>Arts & Crafts</span>
            </button>

            <button
              className={activeCategory === "Stationery" ? "active" : ""}
              onClick={() => setSearchParams({ category: "Stationery" })}
            >
              <FiBookOpen />
              <span>Stationery</span>
            </button>

          </div>
        )}

        {/* Product Grid */}
        <div className="shop-product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                image={product.image}
                link={product.link}
              />
            ))
          ) : (
            <EmptyState
              title="No products found"
              message="We couldn't find anything matching your search. Try another product name or category."
              buttonText="View All Products"
              buttonLink="/shop"
            />
          )}

        </div>

      </section>

    </main>
  );
}

export default Shop;
