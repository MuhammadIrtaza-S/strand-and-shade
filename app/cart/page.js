import CartView from "@/components/CartView";

export default function Page() {
  return (
    <section>
      <h1 className="mb-6 font-display text-3xl font-bold text-plum">Your cart</h1>
      <CartView />
    </section>
  );
}
