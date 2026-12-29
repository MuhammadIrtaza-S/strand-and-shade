import { getUser } from "@/lib/auth";
import { fail } from "@/lib/products";
import { supabase } from "@/lib/supabase";

// GET: list all users (admin only). Password hashes are never sent
export async function GET() {
  if ((await getUser())?.role !== "admin") return fail("Not allowed", 403);
  const { data, error } = await supabase.from("users").select("id, name, email, role").order("id");
  return error ? fail("Could not load users", 500) : Response.json(data);
}

// PATCH: change a user's role (admin only)
export async function PATCH(request) {
  const me = await getUser();
  if (me?.role !== "admin") return fail("Not allowed", 403);
  const { id, role } = await request.json().catch(() => ({}));
  if (!["admin", "worker", "user"].includes(role) || !Number.isInteger(id)) return fail("Invalid request", 400);
  // Stops the admin from locking themselves out
  if (id === me.id) return fail("You cannot change your own role", 400);

  const { error } = await supabase.from("users").update({ role }).eq("id", id);
  return error ? fail("Could not change the role", 500) : Response.json({ ok: true });
}
