import Image from "next/image";
import Link from "next/link";

// Reusable card: used on the home page and the shop page
export default function ProductCard({ id, name, category, price, image_url }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${id}`} className="block">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-line/40 text-sm text-muted">
          {image_url ? (
            <Image src={image_url} alt={name} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
          ) : (
            "Photo coming soon"
          )}
        </div>
        <div className="p-4">
          <p className="text-sm text-muted">{category}</p>
          <h3 className="font-semibold">{name}</h3>
          <p className="mt-2 font-display text-xl text-copper">Rs {price}</p>
        </div>
      </Link>
    </article>
  );
}
