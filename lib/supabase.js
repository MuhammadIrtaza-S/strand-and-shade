import { createClient } from "@supabase/supabase-js";

// Used only by API routes (on the server), so the secret key stays private
export const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
