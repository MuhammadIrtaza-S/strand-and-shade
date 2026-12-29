import { getUser } from "@/lib/auth";
import { fail } from "@/lib/products";
import { supabase } from "@/lib/supabase";

// PATCH: change an order's status (staff and admin only)
export async function PATCH(request, { params }) {
  const user = await getUser();
  if (!["worker", "admin"].includes(user?.role)) return fail("Not allowed", 403);
  const { id } = await params;
  const { status } = await request.json().catch(() => ({}));
  if (!["pending", "processing", "delivered", "cancelled"].includes(status)) return fail("Unknown status", 400);

  // A cancelled order stays cancelled, so its stock is only returned once
  const { data, error } = await supabase.from("orders").update({ status }).eq("id", id).neq("status", "cancelled").select("*, order_items(*)").maybeSingle();
  if (error || !data) return fail("Could not update the order", 400);

  if (status === "cancelled") {
    for (const item of data.order_items.filter((i) => i.product_id)) {
      const { data: product } = await supabase.from("products").select("stock").eq("id", item.product_id).maybeSingle();
      if (product) await supabase.from("products").update({ stock: product.stock + item.quantity }).eq("id", item.product_id);
    }
  }
  return Response.json(data);
}
