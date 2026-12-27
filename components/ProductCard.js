// Reusable card: used on the home page now and the shop page later
export default function ProductCard({ name, category, price }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-4 flex aspect-square items-center justify-center rounded bg-page text-muted">
        Photo coming soon
      </div>
      <h3 className="font-semibold">{name}</h3>
      <p className="text-sm text-muted">{category}</p>
      <p className="mt-2 font-display text-xl text-copper">Rs {price}</p>
    </article>
  );
}
