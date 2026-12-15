"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Props = { productName: string; productId?: string };

export default function QuoteForm({ productName, productId }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // honeypot
    setState("sending");
    const message = String(f.get("message"));
    const { error } = await supabase.rpc("trimite_lead", {
      p_nume: String(f.get("name")),
      p_email: String(f.get("email")),
      // Fallback for a form used without a catalog product: keep the name in the text.
      p_mesaj: productId ? message : `[Produs: ${productName}]\n\n${message}`,
      p_produs_id: productId ?? null,
    });
    setState(error ? "error" : "done");
  }

  if (state === "done") {
    return <p role="status" className="rounded-md bg-teal-50 p-4 text-sm font-semibold text-teal-900">Mulțumim! Te contactăm în curând cu oferta.</p>;
  }

  const input = "w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark px-3 py-2 text-sm";
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="block text-sm font-medium">Nume
        <input name="name" required maxLength={120} autoComplete="name" className={`${input} mt-1`} />
      </label>
      <label className="block text-sm font-medium">Email
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={`${input} mt-1`} />
      </label>
      <label className="block text-sm font-medium">Mesaj
        <textarea name="message" required rows={4} maxLength={5000} className={`${input} mt-1`} />
      </label>
      {state === "error" && <p role="alert" className="text-sm text-red-700">Nu am putut trimite cererea. Încearcă din nou.</p>}
      <button disabled={state === "sending"} className="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60">
        {state === "sending" ? "Se trimite…" : "Cere Ofertă"}
      </button>
    </form>
  );
}
