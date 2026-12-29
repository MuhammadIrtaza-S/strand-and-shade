"use client";

import { useEffect, useState } from "react";

const card = "rounded-lg border border-line bg-surface p-4";

export default function AdminOverview({ myId }) {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [o, u] = await Promise.all([fetch("/api/orders"), fetch("/api/users")]);
        if (!o.ok || !u.ok) throw new Error();
        setOrders(await o.json());
        setUsers(await u.json());
      } catch {
        setMessage("Could not load the overview");
      }
      setLoading(false);
    }
    load();
  }, []);

  async function changeRole(id, role) {
    const res = await fetch("/api/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, role }),
    }).catch(() => null);
    if (!res?.ok) return setMessage("Could not change the role");
    setUsers((list) => list.map((u) => (u.id === id ? { ...u, role } : u)));
    setMessage("Role updated");
  }

  if (loading) return <p role="status" className="my-6">Loading overview...</p>;

  const delivered = orders.filter((o) => o.status === "delivered");
  const stats = [
    ["Sales from delivered orders", `Rs ${delivered.reduce((sum, o) => sum + o.total, 0)}`],
    ["Total orders", orders.length],
    ["Pending orders", orders.filter((o) => o.status === "pending").length],
  ];

  return (
    <div className="my-8 space-y-8">
      <dl className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className={card}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="font-display text-2xl text-copper">{value}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h2 className="mb-3 font-display text-xl font-bold">Users and roles</h2>
        <p role="status" className="text-copper">{message}</p>
        <ul className="space-y-2">
          {users.map((u) => (
            <li key={u.id} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
              <span className="break-all">{u.name} ({u.email})</span>
              <select aria-label={`Role of ${u.name}`} value={u.role} disabled={u.id === myId}
                onChange={(e) => changeRole(u.id, e.target.value)} className="rounded border border-line bg-surface px-3 py-1">
                <option value="user">user</option>
                <option value="worker">worker</option>
                <option value="admin">admin</option>
              </select>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
