const points = [
  ["For salons and homes", "Professional colour, care and tools in one place."],
  ["Cash on delivery", "Order online and pay when your parcel arrives."],
  ["Track your order", "See in your account whether it is pending, processing or delivered."],
];

export default function About() {
  return (
    <article className="space-y-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold text-plum">About Strand &amp; Shade</h1>
        <p className="mt-4 text-lg text-muted">An online store for hairdressing and salon products, from hair colour and shampoo to scissors, dryers, skin care and nails.</p>
      </header>
      <ul className="grid gap-4 md:grid-cols-3">
        {points.map(([title, text]) => (
          <li key={title} className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-display text-xl font-bold">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
