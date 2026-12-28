import OrderList from "@/components/OrderList";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const user = await requireRole("user");
  return (
    <section>
      <h1 className="font-display text-3xl font-bold text-plum">My account</h1>
      <p className="mb-6 mt-2 text-muted">Signed in as {user.name}</p>
      <OrderList />
    </section>
  );
}
