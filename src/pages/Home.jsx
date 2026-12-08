import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import Navbar from "../components.jsx";
import { Footer, ProductCard } from "../components.jsx";

const PRODUCTS_PER_PAGE = 20;

// Electronics-related categories from dummyjson API
const ELECTRONICS_CATEGORIES = [
  "laptops",
  "smartphones",
  "tablets",
  "mobile-accessories",
  "desktop-computers",
];

export default function Home() {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    products,
    categories,
    loading,
    error,
    search,
    setSearch,
  } = useStore();
  const [category, setCategory] = useState("electronics");
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when category or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category, search]);

  const isElectronics = (p) => ELECTRONICS_CATEGORIES.includes(p.category);

  const filteredProducts = products.filter((p) => {
    const matchCategory =
      category === "all"
        ? true
        : category === "electronics"
        ? isElectronics(p)
        : p.category === category;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE) || 1;
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans antialiased">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-20 text-center">
          <div className="animate-pulse text-slate-400 text-lg">Loading products...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans antialiased">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-20 text-center">
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Unable to load products</h2>
          <p className="text-slate-500 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-2563eb hover:bg-1d4ed8 text-white font-medium px-6 py-2.5 rounded-md transition"
          >
            Try Again
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans antialiased">
      <Navbar />
      <section className="hero-section py-8 px-4">
        <div className="container mx-auto text-center max-w-2xl">
          <h1 className="hero-title mb-3">Everyday Essentials</h1>
          <p className="hero-subtitle mb-6 max-w-md mx-auto">
            Discover our curated collection of quality products at honest prices.
          </p>
        </div>
      </section>

      <main id="shop" className="flex-grow container mx-auto px-4 py-8">
        <section className="mb-8" aria-label="Category Filters">
          <div id="category-filters" className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`category-chip px-4 py-1.5 rounded-md text-sm font-medium capitalize transition ${
                category === "all"
                  ? "bg-teal-700 text-white"
                  : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setCategory("electronics")}
              className={`category-chip px-4 py-1.5 rounded-md text-sm font-medium capitalize transition ${
                category === "electronics"
                  ? "bg-teal-700 text-white"
                  : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
              }`}
            >
              Electronics
            </button>
            {categories
              .filter((cat) => cat.slug !== "all")
              .map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`category-chip px-4 py-1.5 rounded-md text-sm font-medium capitalize transition ${
                  category === cat.slug
                    ? "bg-teal-700 text-white"
                    : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Product Catalog">
          <div
            id="products-container"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
          >
            {paginatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
                isInWishlist={isInWishlist(p.id)}
              />
            ))}
            {filteredProducts.length === 0 && (
              <p className="col-span-full text-center text-slate-500 py-10">
                {search
                  ? `No products found matching "${search}".`
                  : "No products found in this category."}
              </p>
            )}
          </div>

          {/* Pagination Controls */}
          {filteredProducts.length > PRODUCTS_PER_PAGE && (
            <div
              className="mt-8 flex items-center justify-between px-4"
              aria-label="Pagination"
            >
              <button
                type="button"
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className="pagination-btn px-4 py-2 rounded-md border border-slate-300 bg-white text-slate-700 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
              >
                Prev
              </button>

              <span className="pagination-info text-sm text-slate-600 font-medium">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="pagination-btn px-4 py-2 rounded-md border border-slate-300 bg-white text-slate-700 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
              >
                Next
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
