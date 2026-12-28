import Dashboard from "@/components/Dashboard";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const user = await requireRole("user");
  return <Dashboard title="My account" user={user} tasks={["View my orders"]} />;
}
