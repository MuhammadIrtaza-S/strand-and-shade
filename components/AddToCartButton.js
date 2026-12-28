"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/cart";

export default function AddToCartButton({ product }) {
  const [added, setAdded] = useState(false);
  if (product.stock < 1) return null;

  return (
    <div className="mt-5 flex items-center gap-4">
      <button onClick={() => { addToCart(product); setAdded(true); }} className="rounded bg-[#46204d] px-6 py-3 font-semibold text-white">
        Add to cart
      </button>
      {added && <Link href="/cart" className="underline">Added. View cart</Link>}
    </div>
  );
}
