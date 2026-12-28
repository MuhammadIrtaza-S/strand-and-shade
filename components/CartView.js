"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cartTotal, readCart, writeCart } from "@/lib/cart";

export default function CartView() {
  const [items, setItems] = useState(null);
  useEffect(() => setItems(readCart()), []);

  function update(next) {
    setItems(next);
    writeCart(next);
  }
  // Keep the quantity between 1 and the stock available
  const change = (id, step) =>
    update(items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, Math.min(i.quantity + step, i.stock)) } : i)));

  if (!items) return <p role="status">Loading cart...</p>;
  if (!items.length) return <p>Your cart is empty. <Link href="/shop" className="underline">Go to the shop</Link></p>;

  return (
    <>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i.id} className="flex flex-wrap items-center gap-4 rounded-lg border border-line bg-surface p-4">
            <p className="flex-1 font-semibold">{i.name}</p>
            <button onClick={() => change(i.id, -1)} aria-label="Less" className="rounded border border-line px-3">-</button>
            <span>{i.quantity}</span>
            <button onClick={() => change(i.id, 1)} aria-label="More" className="rounded border border-line px-3">+</button>
            <p>Rs {i.price * i.quantity}</p>
            <button onClick={() => update(items.filter((x) => x.id !== i.id))} className="text-copper underline">Remove</button>
          </li>
        ))}
      </ul>
      <p className="mt-6 font-display text-2xl">Total: Rs {cartTotal(items)}</p>
      <Link href="/checkout" className="mt-4 inline-block rounded bg-[#46204d] px-6 py-3 font-semibold text-white">Checkout</Link>
    </>
  );
}
