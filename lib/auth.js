import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";

const key = () => new TextEncoder().encode(process.env.AUTH_SECRET);

// Save a signed token in a cookie that browser JavaScript cannot read
export async function createSession(userId) {
  const token = await new SignJWT({ userId }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(key());
  (await cookies()).set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

// Who is logged in? The role is read fresh from the database each time
export async function getUser() {
  const token = (await cookies()).get("session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    const { data } = await supabase.from("users").select("id, name, email, role").eq("id", payload.userId).maybeSingle();
    return data;
  } catch {
    return null;
  }
}

// Protects a page: only the listed roles may open it
export async function requireRole(...roles) {
  const user = await getUser();
  if (!user) redirect("/login");
  if (!roles.includes(user.role)) redirect("/");
  return user;
}
