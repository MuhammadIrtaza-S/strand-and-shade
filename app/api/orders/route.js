import { getUser } from "@/lib/auth";
import { fail } from "@/lib/products";
import { supabase } from "@/lib/supabase";

// Customers see their own orders; staff and admin see all of them
export async function GET() {
  const user = await getUser();
  if (!user) return fail("Please log in", 401);
  let query = supabase.from("orders").select("*, order_items(*)").order("id", { ascending: false });
  if (user.role === "user") query = query.eq("user_id", user.id);
  const { data, error } = await query;
  return error ? fail("Could not load orders", 500) : Response.json(data);
}

export async function POST(request) {
  const user = await getUser();
  if (user?.role !== "user") return fail("Log in as a customer to order", 403);

  const body = await request.json().catch(() => ({}));
  const address = String(body.address ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const items = Array.isArray(body.items) ? body.items : [];
  if (address.length < 10 || !/^[0-9+\- ]{7,15}$/.test(phone) || !items.length) return fail("Please check your details", 400);

  // Prices and stock come from the database, never from the browser
  const wanted = new Map(items.map((i) => [Number(i?.id), Number(i?.quantity)]));
  const { data: products, error: readError } = await supabase.from("products").select("id, name, price, stock").in("id", [...wanted.keys()]);
  if (readError || products.length !== wanted.size) return fail("A product in your cart is no longer available", 400);
  for (const p of products) {
    const quantity = wanted.get(p.id);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > p.stock) return fail(`Not enough stock for ${p.name}`, 400);
  }

  const total = products.reduce((sum, p) => sum + p.price * wanted.get(p.id), 0);
  const { data: order, error } = await supabase.from("orders").insert({ user_id: user.id, total, address, phone }).select().single();
  if (error) return fail("Could not place the order", 500);

  const rows = products.map((p) => ({ order_id: order.id, product_id: p.id, product_name: p.name, price: p.price, quantity: wanted.get(p.id) }));
  const { error: itemError } = await supabase.from("order_items").insert(rows);
  if (itemError) {
    await supabase.from("orders").delete().eq("id", order.id);
    return fail("Could not place the order", 500);
  }
  for (const p of products) {
    await supabase.from("products").update({ stock: p.stock - wanted.get(p.id) }).eq("id", p.id);
  }
  return Response.json(order, { status: 201 });
}
