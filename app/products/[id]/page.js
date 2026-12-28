"use client";

import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// Dynamic route: /products/1, /products/2 and so on
export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, [id]);

  if (error) return <p role="alert" className="text-copper">{error}</p>;
  if (!product) return <p role="status">Loading product...</p>;

  return (
    <article>
      <Link href="/shop" className="text-muted hover:text-copper">Back to shop</Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-line bg-surface text-muted">
          {product.image_url ? (
            <Image src={product.image_url} alt={product.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          ) : (
            "Photo coming soon"
          )}
        </div>
        <div>
          <p className="text-muted">{product.category}</p>
          <h1 className="font-display text-4xl font-bold text-plum">{product.name}</h1>
          <p className="mt-3 font-display text-2xl text-copper">Rs {product.price}</p>
          <p className="mt-4">{product.description}</p>
          <p className="mt-4 text-sm text-muted">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
