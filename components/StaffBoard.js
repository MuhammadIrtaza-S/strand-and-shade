"use client";

import { useEffect, useState } from "react";

const box = "rounded border border-line bg-surface px-3 py-1";
const card = "rounded-lg border border-line bg-surface p-4";

export default function StaffBoard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0); // change it to reload the data

  useEffect(() => {
    async function load() {
      try {
        const [o, p] = await Promise.all([fetch("/api/orders"), fetch("/api/products")]);
        if (!o.ok || !p.ok) throw new Error();
        setOrders(await o.json());
        setProducts(await p.json());
      } catch {
        setMessage("Could not load the dashboard");
      }
      setLoading(false);
    }
    load();
  }, [version]);

  async function patch(url, body) {
    setMessage("Saving...");
    const res = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => null);
    setMessage(res?.ok ? "Saved" : "Could not save");
    setVersion((v) => v + 1);
  }

  function saveStock(e, id) {
    e.preventDefault();
    const value = new FormData(e.target).get("stock");
    if (value === "") return setMessage("Enter a stock number");
    patch(`/api/products/${id}`, { stock: Number(value) });
  }

  if (loading) return <p role="status" className="mt-6">Loading dashboard...</p>;

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-2">
      <p role="status" className="text-copper lg:col-span-2">{message}</p>
      <section>
        <h2 className="mb-3 font-display text-xl font-bold">Orders</h2>
        {!orders.length && <p>No orders yet.</p>}
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.id} className={card}>
              <p className="font-semibold">Order #{o.id}, Rs {o.total}</p>
              <p className="text-sm text-muted">{o.order_items.map((i) => `${i.product_name} x ${i.quantity}`).join(", ")}</p>
              <p className="text-sm">{o.address}, {o.phone}</p>
              <select aria-label={`Status of order ${o.id}`} value={o.status} disabled={o.status === "cancelled"}
                onChange={(e) => patch(`/api/orders/${o.id}`, { status: e.target.value })} className={`${box} mt-2`}>
                {["pending", "processing", "delivered", "cancelled"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 font-display text-xl font-bold">Stock</h2>
        <ul className="space-y-3">
          {products.map((p) => (
            <li key={p.id} className={card}>
              <form key={p.stock} onSubmit={(e) => saveStock(e, p.id)} className="flex items-center gap-3">
                <span className="flex-1">{p.name}</span>
                <input name="stock" type="number" min="0" defaultValue={p.stock} aria-label={`Stock of ${p.name}`} className={`${box} w-20`} />
                <button className="underline">Save</button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
