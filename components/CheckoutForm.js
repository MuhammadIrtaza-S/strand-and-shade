"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { readCart, writeCart } from "@/lib/cart";

const input = "w-full rounded border border-line bg-surface px-4 py-2";

export default function CheckoutForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const { address, phone } = Object.fromEntries(new FormData(e.target));
    const items = readCart();
    if (!items.length) return setError("Your cart is empty");
    if (address.trim().length < 10) return setError("Enter your full address");
    if (!/^[0-9+\- ]{7,15}$/.test(phone.trim())) return setError("Enter a valid phone number");

    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, phone, items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      writeCart([]);
      router.push("/account");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-md space-y-4">
      <h1 className="font-display text-3xl font-bold text-plum">Checkout</h1>
      <p className="text-muted">Payment is cash on delivery.</p>
      <label className="block">Delivery address<textarea name="address" className={input} /></label>
      <label className="block">Phone<input name="phone" type="tel" className={input} /></label>
      {error && <p role="alert" className="text-copper">{error}</p>}
      <button disabled={loading} className="w-full rounded bg-[#46204d] py-3 font-semibold text-white disabled:opacity-60">
        {loading ? "Placing order..." : "Place order"}
      </button>
    </form>
  );
}
