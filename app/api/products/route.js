import { supabase } from "@/lib/supabase";

// GET /api/products?search=...&category=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim();
  const category = searchParams.get("category");

  let query = supabase.from("products").select("*").order("id");
  if (search) query = query.ilike("name", `%${search}%`);
  if (category) query = query.eq("category", category);

  const { data, error } = await query;
  if (error) {
    console.error(error);
    return Response.json({ error: "Could not load products" }, { status: 500 });
  }
  return Response.json(data);
}
