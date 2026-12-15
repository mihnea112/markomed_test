"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/admin/supabase-client";
import { slugify } from "@/lib/admin/leads";
import type { Brand, Produs, TipProdus, VariantaProdus } from "@/lib/admin/types";

const num = (v: FormDataEntryValue | null) => (v === null || v === "" ? null : Number(v));

type Row = { id?: string; marime: string; culoare_nume: string; culoare_hex: string; stoc: string; pret: string };
const emptyRow = (): Row => ({ marime: "", culoare_nume: "", culoare_hex: "#888888", stoc: "0", pret: "" });
const toRow = (v: VariantaProdus): Row => ({
  id: v.id,
  marime: v.marime ?? "",
  culoare_nume: v.culoare_nume ?? "",
  culoare_hex: v.culoare_hex ?? "#888888",
  stoc: String(v.stoc),
  pret: v.pret != null ? String(v.pret) : "",
});

export default function ProductForm({ product, brands, variants = [] }: { product?: Produs; brands: Brand[]; variants?: VariantaProdus[] }) {
  const router = useRouter();
  const [type, setType] = useState<TipProdus>(product?.tip ?? "de_cumparat");
  const [imageUrl, setImageUrl] = useState(product?.imagine_url ?? "");
  const [rows, setRows] = useState<Row[]>(variants.map(toRow));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const supabase = createClient();

  async function uploadImage(file: File) {
    setBusy(true);
    const path = `${crypto.randomUUID()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("imagini-produse").upload(path, file);
    setBusy(false);
    if (error) return setError(error.message);
    setImageUrl(supabase.storage.from("imagini-produse").getPublicUrl(path).data.publicUrl);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const used = type === "de_cumparat" ? rows.filter((r) => r.marime.trim() || r.culoare_nume.trim()) : [];
    const hasVariants = used.length > 0;
    const keys = used.map((r) => `${r.marime.trim().toLowerCase()}|${r.culoare_nume.trim().toLowerCase()}`);
    if (new Set(keys).size !== keys.length) return setError("Două variante au aceeași mărime și culoare.");
    const row = {
      nume: name,
      slug: product?.slug ?? `${slugify(name)}-${Math.random().toString(36).slice(2, 6)}`,
      brand_id: String(f.get("brand_id")),
      tip: type,
      descriere_scurta: String(f.get("short_description") ?? "").trim() || null,
      descriere: String(f.get("description") ?? "").trim() || null,
      imagine_url: imageUrl || null,
      eticheta: String(f.get("tag") ?? "").trim() || null,
      pret: type === "de_cumparat" ? num(f.get("price")) : null,
      pret_vechi: type === "de_cumparat" ? num(f.get("old_price")) : null,
      // With variants, stock lives on each variant, not on the product.
      stoc: type === "de_cumparat" && !hasVariants ? num(f.get("stock_quantity")) : null,
      publicat: f.get("is_published") === "on",
    };
    if (type === "de_cumparat" && row.pret == null) return setError("Un produs de cumpărat are nevoie de preț.");
    if (type === "de_cumparat" && !hasVariants && row.stoc == null) return setError("Completează cantitatea în stoc sau adaugă variante.");
    setBusy(true);
    const q = product
      ? supabase.from("produse").update(row).eq("id", product.id).select("id").single()
      : supabase.from("produse").insert(row).select("id").single();
    const { data, error } = await q;
    if (error) { setBusy(false); return setError(error.message); }

    // Sync variants: delete removed ones, update existing, insert new.
    const payload = used.map((r, i) => ({
      produs_id: data.id,
      marime: r.marime.trim() || null,
      culoare_nume: r.culoare_nume.trim() || null,
      culoare_hex: r.culoare_nume.trim() ? r.culoare_hex : null,
      stoc: Math.max(0, Math.floor(Number(r.stoc) || 0)),
      pret: r.pret === "" ? null : Number(r.pret),
      ordine: i,
      id: r.id,
    }));
    const keep = new Set(payload.map((v) => v.id).filter(Boolean));
    const removed = variants.map((v) => v.id).filter((id) => !keep.has(id));
    if (removed.length) {
      const { error } = await supabase.from("variante_produs").delete().in("id", removed);
      if (error) { setBusy(false); return setError(error.message); }
    }
    const existing = payload.filter((v) => v.id);
    const fresh = payload.filter((v) => !v.id).map(({ id: _id, ...rest }) => rest);
    if (existing.length) {
      const { error } = await supabase.from("variante_produs").upsert(existing);
      if (error) { setBusy(false); return setError(error.message); }
    }
    if (fresh.length) {
      const { error } = await supabase.from("variante_produs").insert(fresh);
      if (error) { setBusy(false); return setError(error.message); }
    }
    setBusy(false);
    router.push(`/admin/products/${data.id}`);
    router.refresh();
  }

  async function remove() {
    if (!product || !confirm("Ștergi produsul și documentele lui? Lead-urile existente rămân.")) return;
    setBusy(true);
    const { data: docs } = await supabase.from("documente_produs").select("cale_fisier").eq("produs_id", product.id);
    const files = (docs ?? []).map((d) => d.cale_fisier).filter((p) => !/^https?:\/\//.test(p));
    if (files.length) await supabase.storage.from("documente-produse").remove(files);
    const { error } = await supabase.from("produse").delete().eq("id", product.id);
    setBusy(false);
    if (error) return setError(error.message);
    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-6">
      <fieldset className="flex gap-3">
        <legend className="mb-2 text-sm font-medium">Tip produs</legend>
        {([["de_cumparat", "De cumpărat (preț + cantitate)"], ["la_oferta", "La ofertă (personalizat)"]] as const).map(([v, l]) => (
          <label key={v} className={`flex-1 rounded-lg border p-3 text-sm ${type === v ? "border-primary bg-teal-50 font-semibold" : "border-slate-300"}`}>
            <input type="radio" name="type" value={v} checked={type === v} onChange={() => setType(v)} className="mr-2" />
            {l}
          </label>
        ))}
      </fieldset>

      <label className="block text-sm font-medium">Nume
        <input name="name" required defaultValue={product?.nume} className="field mt-1" />
      </label>

      <label className="block text-sm font-medium">Brand
        <select name="brand_id" required defaultValue={product?.brand_id ?? ""} className="field mt-1">
          <option value="" disabled>Alege un brand…</option>
          {brands.map((b) => <option key={b.id} value={b.id}>{b.nume}</option>)}
        </select>
        {!brands.length && <span className="mt-1 block text-xs text-red-700">Adaugă mai întâi un brand în pagina Branduri.</span>}
      </label>

      <label className="block text-sm font-medium">Descriere scurtă
        <span className="ml-2 font-normal text-slate-500">apare pe cardurile din catalog (max. 300 caractere)</span>
        <textarea name="short_description" rows={2} maxLength={300} defaultValue={product?.descriere_scurta ?? ""} className="field mt-1" />
      </label>

      <label className="block text-sm font-medium">Descriere completă
        <span className="ml-2 font-normal text-slate-500">apare în pagina produsului</span>
        <textarea name="description" rows={8} defaultValue={product?.descriere ?? ""} className="field mt-1" />
      </label>

      {type === "de_cumparat" && (
        <div className="grid grid-cols-3 gap-4">
          <label className="block text-sm font-medium">Preț (RON)
            <input name="price" type="number" min="0" step="0.01" required defaultValue={product?.pret ?? ""} className="field mt-1" />
          </label>
          <label className="block text-sm font-medium">Preț vechi
            <input name="old_price" type="number" min="0" step="0.01" defaultValue={product?.pret_vechi ?? ""} className="field mt-1" />
          </label>
          {!rows.some((r) => r.marime.trim() || r.culoare_nume.trim()) ? (
            <label className="block text-sm font-medium">Cantitate în stoc
              <input name="stock_quantity" type="number" min="0" step="1" required defaultValue={product?.stoc ?? ""} className="field mt-1" />
            </label>
          ) : (
            <p className="self-end pb-2 text-sm text-slate-600">Stocul se setează pe variante, mai jos.</p>
          )}
        </div>
      )}

      {type === "de_cumparat" && (
        <fieldset className="space-y-3 rounded-lg border border-slate-200 p-4">
          <legend className="px-1 text-sm font-medium">Variante (mărimi / culori)</legend>
          <p className="text-xs text-slate-600">
            Pentru produse cu mai multe mărimi sau culori. Fiecare combinație are stocul ei; prețul gol înseamnă prețul produsului.
            Lasă lista goală dacă produsul nu are variante.
          </p>
          {rows.length > 0 && (
            <div className="grid grid-cols-[1fr_3rem_1fr_5rem_6rem_auto] items-center gap-2 text-xs font-semibold text-slate-600">
              <span>Mărime</span><span>Culoare</span><span>Nume culoare</span><span>Stoc</span><span>Preț</span><span />
            </div>
          )}
          {rows.map((r, i) => {
            const set = (patch: Partial<Row>) => setRows(rows.map((x, j) => (j === i ? { ...x, ...patch } : x)));
            return (
              <div key={r.id ?? i} className="grid grid-cols-[1fr_3rem_1fr_5rem_6rem_auto] items-center gap-2">
                <input value={r.marime} onChange={(e) => set({ marime: e.target.value })} placeholder="M" aria-label={`Mărime, varianta ${i + 1}`} className="field" />
                <input type="color" value={r.culoare_hex} onChange={(e) => set({ culoare_hex: e.target.value })} aria-label={`Culoare, varianta ${i + 1}`} className="h-9 w-full cursor-pointer rounded border border-slate-300 bg-white p-1" />
                <input value={r.culoare_nume} onChange={(e) => set({ culoare_nume: e.target.value })} placeholder="Gri" aria-label={`Nume culoare, varianta ${i + 1}`} className="field" />
                <input type="number" min="0" step="1" value={r.stoc} onChange={(e) => set({ stoc: e.target.value })} aria-label={`Stoc, varianta ${i + 1}`} className="field" />
                <input type="number" min="0" step="0.01" value={r.pret} onChange={(e) => set({ pret: e.target.value })} placeholder="—" aria-label={`Preț, varianta ${i + 1}`} className="field" />
                <button type="button" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label={`Șterge varianta ${i + 1}`} className="px-1 text-sm font-semibold text-red-700 hover:underline">Șterge</button>
              </div>
            );
          })}
          <button type="button" onClick={() => setRows([...rows, emptyRow()])} className="btn-ghost">+ Adaugă variantă</button>
        </fieldset>
      )}

      <label className="block text-sm font-medium">Etichetă (opțional)
        <input name="tag" defaultValue={product?.eticheta ?? ""} placeholder="Nou, -15% …" className="field mt-1" />
      </label>

      <div className="text-sm font-medium">
        Imagine
        <div className="mt-1 flex items-center gap-4">
          {imageUrl && <img src={imageUrl} alt="" className="h-16 w-16 rounded border border-slate-200 object-contain" />}
          <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])} aria-label="Încarcă imagine" />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="is_published" defaultChecked={product?.publicat} className="h-4 w-4" />
        Publicat pe site
      </label>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="flex items-center justify-between">
        <button className="btn" disabled={busy}>{product ? "Salvează" : "Creează produs"}</button>
        {product && <button type="button" onClick={remove} className="text-sm font-semibold text-red-700 hover:underline">Șterge produsul</button>}
      </div>
    </form>
  );
}
