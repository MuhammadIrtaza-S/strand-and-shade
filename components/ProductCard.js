import Image from "next/image";
import Link from "next/link";

// Reusable card: used on the home page and the shop page
export default function ProductCard({ id, name, category, price, image_url }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-4">
      <Link href={`/products/${id}`} className="block hover:opacity-80">
        <div className="relative mb-4 flex aspect-square items-center justify-center overflow-hidden rounded bg-page text-muted">
          {image_url ? (
            <Image src={image_url} alt={name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
          ) : (
            "Photo coming soon"
          )}
        </div>
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-muted">{category}</p>
        <p className="mt-2 font-display text-xl text-copper">Rs {price}</p>
      </Link>
    </article>
  );
}
