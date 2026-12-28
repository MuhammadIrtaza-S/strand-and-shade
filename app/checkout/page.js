import CheckoutForm from "@/components/CheckoutForm";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  await requireRole("user");
  return <CheckoutForm />;
}
