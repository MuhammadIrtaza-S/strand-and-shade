import Dashboard from "@/components/Dashboard";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const user = await requireRole("admin");
  return <Dashboard title="Admin dashboard" user={user} tasks={["Add, edit and delete products", "Manage user roles", "See sales totals"]} />;
}
