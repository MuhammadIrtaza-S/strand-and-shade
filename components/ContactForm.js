"use client";

import { useState } from "react";

const STORE_EMAIL = "hello@strandandshade.example"; // replace with your email
const input = "w-full rounded border border-line bg-surface px-4 py-2";

export default function ContactForm() {
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    const { name, message } = Object.fromEntries(new FormData(e.target));
    if (!name.trim()) return setError("Enter your name");
    if (message.trim().length < 10) return setError("Write at least 10 characters");
    setError("");
    window.location.href = `mailto:${STORE_EMAIL}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(message)}`;
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <label className="block">Name<input name="name" className={input} /></label>
      <label className="block">Message<textarea name="message" rows="5" className={input} /></label>
      {error && <p role="alert" className="text-copper">{error}</p>}
      <button className="rounded-full bg-[#46204d] px-6 py-3 font-semibold text-white">Open in email</button>
    </form>
  );
}
