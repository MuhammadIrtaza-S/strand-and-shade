import bcrypt from "bcryptjs";
import { createSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return fail("Please check your details", 400);

  // The role is never taken from the request, so nobody can sign up as admin
  const password_hash = await bcrypt.hash(password, 10);
  const { data, error } = await supabase.from("users").insert({ name, email, password_hash }).select("id, role").single();
  if (error?.code === "23505") return fail("That email is already registered", 409);
  if (error) {
    console.error(error);
    return fail("Could not create the account", 500);
  }
  await createSession(data.id);
  return Response.json({ role: data.role }, { status: 201 });
}
