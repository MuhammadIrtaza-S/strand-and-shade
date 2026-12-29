import Link from "next/link";
import FeaturedProducts from "@/components/FeaturedProducts";
import { categories } from "@/lib/sampleData";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="hero grid items-center gap-6 overflow-hidden rounded-3xl px-6 py-12 text-white md:grid-cols-2 md:px-12">
        <div>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">Supplies for good hair days and busy salons</h1>
          <p className="mt-4 text-lg text-white/80">Colour, care, styling tools and salon essentials, delivered to your door.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-white px-6 py-3 font-semibold text-[#2e1a33] hover:bg-[#f3d9a4]">Shop all products</Link>
            <Link href="/about" className="rounded-full border border-white/50 px-6 py-3 font-semibold hover:bg-white/10">About us</Link>
          </div>
        </div>
        <div className="fan relative h-64 scale-75 md:h-72 md:scale-100" aria-hidden="true">
          {categories.map((c, i) => (
            <span key={c.name} style={{ backgroundColor: c.color, "--angle": `${(i - 2.5) * 17}deg` }} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 font-display text-2xl font-bold">Shop by category</h2>
        <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
          {categories.map((c) => (
            <li key={c.name}>
              <Link href={{ pathname: "/shop", query: { category: c.name } }} className="block text-center transition hover:-translate-y-2">
                <div className="swatch" style={{ backgroundColor: c.color }} />
                <span className="mt-2 block text-sm font-medium">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-6 font-display text-2xl font-bold">Popular right now</h2>
        <FeaturedProducts />
      </section>
    </div>
  );
}
