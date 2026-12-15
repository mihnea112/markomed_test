import { createClient } from "@supabase/supabase-js";

// Public (anon) client. RLS only lets it read published catalog data and call trimite_lead().
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://localhost",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "missing",
);
