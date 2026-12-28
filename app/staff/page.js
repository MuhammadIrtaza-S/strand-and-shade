import Dashboard from "@/components/Dashboard";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const user = await requireRole("worker", "admin");
  return <Dashboard title="Staff dashboard" user={user} tasks={["Update stock", "Update order status"]} />;
}
