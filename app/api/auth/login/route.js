import bcrypt from "bcryptjs";
import { createSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const { data: user, error } = await supabase.from("users").select("id, role, password_hash").eq("email", email).maybeSingle();
  if (error) {
    console.error(error);
    return Response.json({ error: "Could not log in" }, { status: 500 });
  }
  if (!user || !(await bcrypt.compare(String(body.password ?? ""), user.password_hash))) {
    return Response.json({ error: "Wrong email or password" }, { status: 401 });
  }
  await createSession(user.id);
  return Response.json({ role: user.role });
}
