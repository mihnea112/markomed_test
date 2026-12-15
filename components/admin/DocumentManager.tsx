"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Trash2 } from "lucide-react";
import { createClient } from "@/lib/admin/supabase-client";
import { slugify } from "@/lib/admin/leads";
import type { DocumentProdus } from "@/lib/admin/types";

const kb = (n: number | null) => (n ? `${(n / 1024).toFixed(0)} KB` : "");

export default function DocumentManager({ productId, documents }: { productId: string; documents: DocumentProdus[] }) {
  const router = useRouter();
  const supabase = createClient();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const isLink = (path: string) => /^https?:\/\//.test(path);
  const url = (path: string) => isLink(path) ? path : supabase.storage.from("documente-produse").getPublicUrl(path).data.publicUrl;

  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) return;
    setBusy(true);
    setError("");
    const ext = file.name.split(".").pop();
    const path = `${productId}/${crypto.randomUUID()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
    const up = await supabase.storage.from("documente-produse").upload(path, file);
    if (up.error) { setBusy(false); return setError(up.error.message); }
    const { error } = await supabase.from("documente_produs").insert({
      produs_id: productId, titlu: title.trim() || file.name, cale_fisier: path,
      nume_fisier: file.name, tip_mime: file.type || null, marime_octeti: file.size,
    });
    if (error) await supabase.storage.from("documente-produse").remove([path]);
    setBusy(false);
    if (error) return setError(error.message);
    setTitle(""); setFile(null); e.currentTarget.reset();
    router.refresh();
  }

  async function remove(d: DocumentProdus) {
    if (!confirm(`Ștergi documentul „${d.titlu}”?`)) return;
    if (!isLink(d.cale_fisier)) await supabase.storage.from("documente-produse").remove([d.cale_fisier]);
    const { error } = await supabase.from("documente_produs").delete().eq("id", d.id);
    if (error) return setError(error.message);
    router.refresh();
  }

  return (
    <section className="max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="font-semibold">Documente suplimentare</h2>
      <ul className="divide-y divide-slate-100">
        {documents.map((d) => (
          <li key={d.id} className="flex items-center justify-between py-2 text-sm">
            <a href={url(d.cale_fisier)} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-medium text-primary hover:underline">
              <FileText size={16} /> {d.titlu} <span className="font-normal text-slate-500">{kb(d.marime_octeti)}</span>
            </a>
            <button onClick={() => remove(d)} aria-label={`Șterge ${d.titlu}`} className="text-slate-500 hover:text-red-700"><Trash2 size={16} /></button>
          </li>
        ))}
        {!documents.length && <li className="py-2 text-sm text-slate-600">Niciun document (fișe tehnice, manuale, certificate…).</li>}
      </ul>
      <form onSubmit={add} className="flex flex-wrap items-end gap-3 border-t border-slate-100 pt-4">
        <label className="flex-1 text-sm font-medium">Titlu
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Fișă tehnică" className="field mt-1" />
        </label>
        <input type="file" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} aria-label="Fișier" className="text-sm" />
        <button className="btn" disabled={busy || !file}>{busy ? "Se încarcă…" : "Adaugă"}</button>
      </form>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </section>
  );
}
