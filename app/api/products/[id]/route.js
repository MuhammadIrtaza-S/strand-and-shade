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
