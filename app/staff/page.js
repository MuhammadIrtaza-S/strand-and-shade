import StaffBoard from "@/components/StaffBoard";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const user = await requireRole("worker", "admin");
  return (
    <section>
      <h1 className="font-display text-3xl font-bold text-plum">Staff dashboard</h1>
      <p className="mt-2 text-muted">Signed in as {user.name} ({user.role})</p>
      <StaffBoard />
    </section>
  );
}
