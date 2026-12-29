import { getUser } from "@/lib/auth";
import { fail, isAdmin, readProduct, removeImage } from "@/lib/products";
import { supabase } from "@/lib/supabase";

// GET /api/products/5
export async function GET(request, { params }) {
  const { id } = await params;
  const notFound = Response.json({ error: "Product not found" }, { status: 404 });
  if (!/^\d+$/.test(id)) return notFound;

  const { data, error } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error(error);
    return Response.json({ error: "Could not load the product" }, { status: 500 });
  }
  return data ? Response.json(data) : notFound;
}

// PUT: update a product (admin only)
export async function PUT(request, { params }) {
  if (!(await isAdmin())) return fail("Not allowed", 403);
  const { id } = await params;
  const { product, error: invalid } = await readProduct(request);
  if (invalid) return fail(invalid, 400);

  const { data: old } = await supabase.from("products").select("image_url").eq("id", id).maybeSingle();
  const { data, error } = await supabase.from("products").update(product).eq("id", id).select().single();
  if (error) {
    console.error(error);
    return fail("Could not update the product", 500);
  }
  if (product.image_url) await removeImage(old?.image_url);
  return Response.json(data);
}

// DELETE: remove a product (admin only)
export async function DELETE(request, { params }) {
  if (!(await isAdmin())) return fail("Not allowed", 403);
  const { id } = await params;
  const { data, error } = await supabase.from("products").delete().eq("id", id).select().single();
  if (error) {
    console.error(error);
    return fail("Could not delete the product", 500);
  }
  await removeImage(data.image_url);
  return Response.json({ ok: true });
}

// PATCH: update only the stock (staff and admin)
export async function PATCH(request, { params }) {
  const user = await getUser();
  if (!["worker", "admin"].includes(user?.role)) return fail("Not allowed", 403);
  const { id } = await params;
  const { stock } = await request.json().catch(() => ({}));
  if (!Number.isInteger(stock) || stock < 0) return fail("Stock must be 0 or more", 400);

  const { error } = await supabase.from("products").update({ stock }).eq("id", id);
  return error ? fail("Could not update the stock", 500) : Response.json({ ok: true });
}
