import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, featured } from "@/lib/sampleData";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold leading-tight text-plum md:text-6xl">
          Supplies for good hair days and busy salons
        </h1>
        <p className="mt-4 text-lg text-muted">
          Colour, care, styling tools and salon essentials, delivered to your door.
        </p>
        <Link href="/shop" className="mt-6 inline-block rounded bg-[#46204d] px-6 py-3 font-semibold text-white hover:bg-[#a8482a]">
          Shop all products
        </Link>
      </section>

      <section>
        <h2 className="mb-6 font-display text-2xl font-bold">Shop by category</h2>
        <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
          {categories.map((c) => (
            <li key={c.name}>
              <Link href={{ pathname: "/shop", query: { category: c.name } }} className="block text-center hover:opacity-80">
                <div className="swatch" style={{ backgroundColor: c.color }} />
                <span className="mt-2 block text-sm font-medium">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-6 font-display text-2xl font-bold">Popular right now</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} id={p.id} name={p.name} category={p.category} price={p.price} />
          ))}
        </div>
      </section>
    </div>
  );
}
