"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const homeFor = { admin: "/admin", worker: "/staff", user: "/account" };
const input = "w-full rounded border border-line bg-surface px-4 py-2";

// One form for both pages: mode is "login" or "register"
export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (isRegister && !form.name.trim()) return setError("Enter your name");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email");
    if (form.password.length < 8) return setError("Password must be at least 8 characters");
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push(homeFor[data.role]);
      router.refresh();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-sm space-y-4">
      <h1 className="font-display text-3xl font-bold text-plum">{isRegister ? "Create account" : "Log in"}</h1>
      {isRegister && (
        <label className="block">Name<input name="name" value={form.name} onChange={change} className={input} /></label>
      )}
      <label className="block">Email<input name="email" type="email" value={form.email} onChange={change} className={input} /></label>
      <label className="block">Password<input name="password" type="password" value={form.password} onChange={change} className={input} /></label>
      {error && <p role="alert" className="text-copper">{error}</p>}
      <button disabled={loading} className="w-full rounded bg-[#46204d] px-4 py-3 font-semibold text-white disabled:opacity-60">
        {loading ? "Please wait..." : isRegister ? "Sign up" : "Log in"}
      </button>
      <p className="text-sm">
        <Link href={isRegister ? "/login" : "/register"} className="underline">
          {isRegister ? "Already have an account? Log in" : "New here? Create an account"}
        </Link>
      </p>
    </form>
  );
}
