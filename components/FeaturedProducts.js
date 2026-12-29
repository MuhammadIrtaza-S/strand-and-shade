"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function FeaturedProducts() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/products")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const all = await res.json();
        // Show products that have photos first
        setProducts(all.sort((a, b) => Boolean(b.image_url) - Boolean(a.image_url)).slice(0, 4));
      })
      .catch(() => setError(true));
  }, []);

  if (error) return <p role="alert" className="text-copper">Could not load products.</p>;
  if (!products) return <p role="status">Loading products...</p>;
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} {...p} />)}
    </div>
  );
}
