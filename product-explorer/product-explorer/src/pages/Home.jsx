import { useState } from "react";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";
import ProductCard from "../components/ProductCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

const BASE = "https://dummyjson.com";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // The API is only called with the debounced value (500ms after typing stops)
  const debouncedSearch = useDebounce(search, 500);

  const url = debouncedSearch.trim()
    ? `${BASE}/products/search?q=${encodeURIComponent(debouncedSearch.trim())}&limit=100`
    : `${BASE}/products?limit=100`;

  const { data, loading, error } = useFetch(url);
  const { data: catData } = useFetch(`${BASE}/products/categories`);

  // The categories endpoint returns objects {slug, name}; handle plain strings too
  const categories = (catData || []).map((c) =>
    typeof c === "string" ? { slug: c, name: c } : c
  );

  // Category filter is applied on the already-fetched list (so it combines with search)
  const products = (data?.products || []).filter(
    (p) => category === "all" || p.category === category
  );

  return (
    <>
      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories} value={category} onChange={setCategory} />
      </div>

      {loading && <Loader text="Loading products..." />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && products.length === 0 && (
        <p className="center-box">No products found.</p>
      )}
      {!loading && !error && (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
