"use client";

import { useEffect, useState } from "react";

export default function OrderList() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/orders")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setOrders(await res.json());
      })
      .catch(() => setError("Could not load your orders"));
  }, []);

  if (error) return <p role="alert" className="text-copper">{error}</p>;
  if (!orders) return <p role="status">Loading orders...</p>;
  if (!orders.length) return <p>You have no orders yet.</p>;

  return (
    <ul className="space-y-3">
      {orders.map((o) => (
        <li key={o.id} className="rounded-lg border border-line bg-surface p-4">
          <p className="font-semibold">Order #{o.id}: {o.status}</p>
          <p className="text-sm text-muted">{o.order_items.map((i) => `${i.product_name} x ${i.quantity}`).join(", ")}</p>
          <p>Rs {o.total}</p>
        </li>
      ))}
    </ul>
  );
}
