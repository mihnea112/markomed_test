"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/admin/supabase-client";
import { slugify } from "@/lib/admin/leads";
import type { Specialitate } from "@/lib/admin/types";

type ProductOption = { id: string; nume: string; brand: string; sameBrand: boolean };
type Faq = { intrebare: string; raspuns: string };

const lines = (v: FormDataEntryValue | null) => String(v ?? "").split("\n").map((x) => x.trim()).filter(Boolean);

export default function SpecialtyForm({
  brandId, specialty, products, selected = [],
}: { brandId: string; specialty?: Specialitate; products: ProductOption[]; selected?: string[] }) {
  const router = useRouter();
  const supabase = createClient();
  const [faq, setFaq] = useState<Faq[]>(specialty?.intrebari ?? []);
  const [picked, setPicked] = useState<Set<string>>(new Set(selected));
  const [imageUrl, setImageUrl] = useState(specialty?.imagine_url ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function uploadImage(file: File) {
    setBusy(true);
    const path = `specialitati/${crypto.randomUUID()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("imagini-produse").upload(path, file);
    setBusy(false);
    if (error) return setError(error.message);
    setImageUrl(supabase.storage.from("imagini-produse").getPublicUrl(path).data.publicUrl);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim() || null;
    const nume = String(f.get("nume")).trim();
    const row = {
      brand_id: brandId,
      slug: specialty?.slug ?? slugify(nume),
      nume,
      titlu: text("titlu"),
      rezumat: text("rezumat"),
      cum_functioneaza: text("cum_functioneaza"),
      beneficii: lines(f.get("beneficii")),
      videouri: lines(f.get("videouri")),
      intrebari: faq.filter((q) => q.intrebare.trim() && q.raspuns.trim()).map((q) => ({ intrebare: q.intrebare.trim(), raspuns: q.raspuns.trim() })),
      brosura_url: text("brosura_url"),
      imagine_url: imageUrl || null,
      ordine: Number(f.get("ordine") || 0),
      publicat: f.get("publicat") === "on",
    };
    setBusy(true);
    const q = specialty
      ? supabase.from("specialitati").update(row).eq("id", specialty.id).select("id").single()
      : supabase.from("specialitati").insert(row).select("id").single();
    const { data, error } = await q;
    if (error) { setBusy(false); return setError(error.code === "23505" ? "Există deja o specialitate cu acest nume." : error.message); }

    // Replace the product links.
    const del = await supabase.from("specialitate_produse").delete().eq("specialitate_id", data.id);
    if (del.error) { setBusy(false); return setError(del.error.message); }
    if (picked.size) {
      const ins = await supabase.from("specialitate_produse").insert([...picked].map((produs_id, i) => ({ specialitate_id: data.id, produs_id, ordine: i })));
      if (ins.error) { setBusy(false); return setError(ins.error.message); }
    }
    setBusy(false);
    router.push(`/admin/brands/${brandId}`);
    router.refresh();
  }

  async function remove() {
    if (!specialty || !confirm("Ștergi această specialitate? Produsele nu se șterg.")) return;
    const { error } = await supabase.from("specialitati").delete().eq("id", specialty.id);
    if (error) return setError(error.message);
    router.push(`/admin/brands/${brandId}`);
    router.refresh();
  }

  const toggle = (id: string) => setPicked((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const area = "field mt-1";

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-6">
      <div className="grid grid-cols-[1fr_6rem] gap-4">
        <label className="block text-sm font-medium">Nume specialitate
          <input name="nume" required defaultValue={specialty?.nume} placeholder="Flebologie" className="field mt-1" />
        </label>
        <label className="block text-sm font-medium">Ordine
          <input name="ordine" type="number" step="1" defaultValue={specialty?.ordine ?? 0} className="field mt-1" />
        </label>
      </div>
      <label className="block text-sm font-medium">Titlul paginii
        <input name="titlu" defaultValue={specialty?.titlu ?? ""} placeholder="Terapie laser endovenoasă (EVLT)" className="field mt-1" />
      </label>
      <label className="block text-sm font-medium">Rezumat <span className="font-normal text-slate-500">card + introducere</span>
        <textarea name="rezumat" rows={3} defaultValue={specialty?.rezumat ?? ""} className={area} />
      </label>
      <label className="block text-sm font-medium">Cum funcționează <span className="font-normal text-slate-500">paragrafe separate printr-un rând gol</span>
        <textarea name="cum_functioneaza" rows={10} defaultValue={specialty?.cum_functioneaza ?? ""} className={area} />
      </label>
      <label className="block text-sm font-medium">Beneficii <span className="font-normal text-slate-500">câte unul pe rând</span>
        <textarea name="beneficii" rows={5} defaultValue={specialty?.beneficii?.join("\n") ?? ""} className={area} />
      </label>
      <label className="block text-sm font-medium">Videoclipuri YouTube <span className="font-normal text-slate-500">câte un link pe rând</span>
        <textarea name="videouri" rows={3} defaultValue={specialty?.videouri?.join("\n") ?? ""} placeholder="https://www.youtube.com/watch?v=…" className={area} />
      </label>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">Întrebări frecvente</legend>
        {faq.map((q, i) => (
          <div key={i} className="space-y-2 rounded-lg border border-slate-200 p-3">
            <input value={q.intrebare} onChange={(e) => setFaq(faq.map((x, j) => (j === i ? { ...x, intrebare: e.target.value } : x)))} placeholder="Întrebare" aria-label={`Întrebarea ${i + 1}`} className="field" />
            <textarea value={q.raspuns} onChange={(e) => setFaq(faq.map((x, j) => (j === i ? { ...x, raspuns: e.target.value } : x)))} rows={3} placeholder="Răspuns" aria-label={`Răspunsul ${i + 1}`} className="field" />
            <button type="button" onClick={() => setFaq(faq.filter((_, j) => j !== i))} className="text-sm font-semibold text-red-700 hover:underline">Șterge întrebarea</button>
          </div>
        ))}
        <button type="button" onClick={() => setFaq([...faq, { intrebare: "", raspuns: "" }])} className="btn-ghost">+ Adaugă întrebare</button>
      </fieldset>

      <label className="block text-sm font-medium">Link broșură (PDF)
        <input name="brosura_url" type="url" defaultValue={specialty?.brosura_url ?? ""} placeholder="https://…" className="field mt-1" />
      </label>

      <div className="text-sm font-medium">
        Imagine
        <div className="mt-1 flex items-center gap-4">
          {imageUrl && <img src={imageUrl} alt="" className="h-16 w-24 rounded border border-slate-200 object-cover" />}
          <input type="file" accept="image/*" aria-label="Încarcă imagine" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])} />
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">Produse folosite în această specialitate</legend>
        <ul className="mt-2 max-h-64 space-y-1 overflow-y-auto rounded-lg border border-slate-200 p-3">
          {products.map((p) => (
            <li key={p.id}>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={picked.has(p.id)} onChange={() => toggle(p.id)} className="h-4 w-4" />
                {p.nume} <span className="text-slate-500">{p.brand}</span>
              </label>
            </li>
          ))}
          {!products.length && <li className="text-sm text-slate-600">Nu există produse încă.</li>}
        </ul>
      </fieldset>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="publicat" defaultChecked={specialty?.publicat} className="h-4 w-4" />
        Publicat pe site
      </label>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="flex items-center justify-between">
        <button className="btn" disabled={busy}>{specialty ? "Salvează" : "Creează specialitatea"}</button>
        {specialty && <button type="button" onClick={remove} className="text-sm font-semibold text-red-700 hover:underline">Șterge specialitatea</button>}
      </div>
    </form>
  );
}
