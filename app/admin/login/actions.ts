"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/admin/supabase-server";

export async function signIn(_: { error?: string; email?: string }, formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: String(formData.get("password") ?? ""),
  });
  if (error) return { error: "Email sau parolă incorecte.", email };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
