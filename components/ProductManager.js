"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { categories } from "@/lib/sampleData";

const input = "w-full rounded border border-line bg-surface px-3 py-2";

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null); // product being edited
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [version, setVersion] = useState(0); // change it to reload the list

  useEffect(() => {
    fetch("/api/products")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setProducts(await res.json());
      })
      .catch(() => setMessage("Could not load products"))
      .finally(() => setLoading(false));
  }, [version]);

  async function send(url, options, success) {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch(url, options);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage(success);
      setVersion((v) => v + 1);
      return true;
    } catch (err) {
      setMessage(err.message || "Something went wrong");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function save(e) {
    e.preventDefault();
    const form = e.target;
    const body = new FormData(form);
    if (body.get("image").size > 2 * 1024 * 1024) return setMessage("Photo must be under 2 MB");
    const url = editing ? `/api/products/${editing.id}` : "/api/products";
    const ok = await send(url, { method: editing ? "PUT" : "POST", body }, "Product saved");
    if (ok) {
      form.reset();
      setEditing(null);
    }
  }

  function remove(product) {
    if (window.confirm(`Delete ${product.name}?`)) {
      send(`/api/products/${product.id}`, { method: "DELETE" }, "Product deleted");
      if (editing?.id === product.id) setEditing(null);
    }
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[20rem_1fr]">
      <form key={editing?.id ?? "new"} onSubmit={save} className="h-fit space-y-3 rounded-lg border border-line bg-surface p-4">
        <h2 className="font-display text-xl font-bold">{editing ? "Edit product" : "Add product"}</h2>
        <label className="block">Name<input name="name" required defaultValue={editing?.name} className={input} /></label>
        <label className="block">Category
          <select name="category" defaultValue={editing?.category} className={input}>
            {categories.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </label>
        <label className="block">Price (Rs)<input name="price" type="number" min="0" required defaultValue={editing?.price} className={input} /></label>
        <label className="block">Stock<input name="stock" type="number" min="0" required defaultValue={editing?.stock} className={input} /></label>
        <label className="block">Description<textarea name="description" defaultValue={editing?.description} className={input} /></label>
        <label className="block">Photo (under 2 MB)<input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={input} /></label>
        <button disabled={saving} className="w-full rounded bg-[#46204d] py-2 font-semibold text-white disabled:opacity-60">
          {saving ? "Please wait..." : "Save product"}
        </button>
        {editing && <button type="button" onClick={() => setEditing(null)} className="w-full underline">Cancel</button>}
        {message && <p role="status" className="text-copper">{message}</p>}
      </form>

      <ul className="space-y-3">
        {loading && <li>Loading products...</li>}
        {products.map((p) => (
          <li key={p.id} className="flex items-center gap-4 rounded-lg border border-line bg-surface p-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded bg-page">
              {p.image_url && <Image src={p.image_url} alt="" fill sizes="56px" className="object-cover" />}
            </div>
            <div className="flex-1">
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-muted">Rs {p.price}, {p.stock} in stock</p>
            </div>
            <button onClick={() => setEditing(p)} className="underline">Edit</button>
            <button onClick={() => remove(p)} className="text-copper underline">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
