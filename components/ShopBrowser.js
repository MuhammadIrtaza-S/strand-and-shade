"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/lib/sampleData";

export default function ShopBrowser({ initialCategory }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs again whenever the search text or category changes
  useEffect(() => {
    const controller = new AbortController();
    // Wait until the person pauses typing before asking the server
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const query = new URLSearchParams({ search, category });
        const res = await fetch(`/api/products?${query}`, { signal: controller.signal });
        if (!res.ok) throw new Error();
        setProducts(await res.json());
      } catch {
        if (controller.signal.aborted) return;
        setError("Could not load products. Please try again.");
      }
      setLoading(false);
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, category]);

  return (
    <div>
      <h1 className="mb-6 font-display text-4xl font-bold text-plum">Shop</h1>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products" aria-label="Search products"
          className="flex-1 rounded border border-line bg-surface px-4 py-2" />
        <select value={category} onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category" className="rounded border border-line bg-surface px-4 py-2">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {loading && <p role="status">Loading products...</p>}
      {error && <p role="alert" className="text-copper">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products match. Try another search.</p>}
      {!loading && !error && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}
