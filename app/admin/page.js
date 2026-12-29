import Link from "next/link";
import AdminOverview from "@/components/AdminOverview";
import ProductManager from "@/components/ProductManager";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const user = await requireRole("admin");
  return (
    <section>
      <h1 className="font-display text-3xl font-bold text-plum">Admin dashboard</h1>
      <p className="mt-2 text-muted">Signed in as {user.name} ({user.role})</p>
      <Link href="/staff" className="underline">Manage orders and stock</Link>
      <AdminOverview myId={user.id} />
      <h2 className="font-display text-xl font-bold">Products</h2>
      <ProductManager />
    </section>
  );
}
