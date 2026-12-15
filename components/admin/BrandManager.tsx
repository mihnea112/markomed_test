"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { createClient } from "@/lib/admin/supabase-client";
import { slugify } from "@/lib/admin/leads";
import type { Brand } from "@/lib/admin/types";

export default function BrandManager({ brands, usage }: { brands: Brand[]; usage: Record<string, number> }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await createClient().from("branduri").insert({ nume: name.trim(), slug: slugify(name) });
    setBusy(false);
    if (error) return setError(error.code === "23505" ? "Brandul există deja." : error.message);
    setName("");
    router.refresh();
  }

  async function remove(b: Brand) {
    if (!confirm(`Ștergi brandul ${b.nume}?`)) return;
    const { error } = await createClient().from("branduri").delete().eq("id", b.id);
    if (error) return setError("Nu poți șterge un brand care are produse.");
    router.refresh();
  }

  return (
    <div className="max-w-xl space-y-6">
      <form onSubmit={add} className="flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Nume brand nou" aria-label="Nume brand" className="field" />
        <button className="btn shrink-0" disabled={busy}>Adaugă</button>
      </form>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {brands.map((b) => (
          <li key={b.id} className="flex items-center justify-between px-4 py-3">
            <Link href={`/admin/brands/${b.id}`} className="font-medium text-primary hover:underline">{b.nume}</Link>
            <span className="flex items-center gap-4 text-sm text-slate-600">
              {usage[b.id] ?? 0} produse
              <button onClick={() => remove(b)} aria-label={`Șterge ${b.nume}`} className="text-slate-500 hover:text-red-700"><Trash2 size={16} /></button>
            </span>
          </li>
        ))}
        {!brands.length && <li className="px-4 py-6 text-sm text-slate-600">Niciun brand încă.</li>}
      </ul>
    </div>
  );
}
