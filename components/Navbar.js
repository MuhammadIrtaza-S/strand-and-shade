"use client"; // needed because this component uses state

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const roleLink = {
  admin: { href: "/admin", label: "Admin" },
  worker: { href: "/staff", label: "Staff" },
  user: { href: "/account", label: "My account" },
};

export default function Navbar() {
  const [open, setOpen] = useState(false); // is the mobile menu open?
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  // Check who is logged in whenever the page changes
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, [pathname]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  const links = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    ...(!user || user.role === "user" ? [{ href: "/cart", label: "Cart" }] : []),
    user ? roleLink[user.role] : { href: "/login", label: "Log in" },
  ];

  return (
    <header className="border-b border-line bg-surface">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-4">
        <Link href="/" className="font-display text-2xl font-bold text-plum">Strand &amp; Shade</Link>
        <button className="rounded border border-line px-3 py-1 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-4 md:flex md:w-auto md:flex-row md:gap-7 md:pt-0`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)} className="hover:text-copper">{link.label}</Link>
            </li>
          ))}
          {user && <li><button onClick={logout} className="hover:text-copper">Log out</button></li>}
          <li><ThemeToggle /></li>
        </ul>
      </nav>
    </header>
  );
}
