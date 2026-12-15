"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/admin/supabase-client";
import { slugify } from "@/lib/admin/leads";
import type { Brand } from "@/lib/admin/types";

type Img = "logo_url" | "imagine_url";

export default function BrandForm({ brand }: { brand: Brand }) {
  const router = useRouter();
  const supabase = createClient();
  const [images, setImages] = useState<Record<Img, string>>({ logo_url: brand.logo_url ?? "", imagine_url: brand.imagine_url ?? "" });
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  async function upload(field: Img, file: File) {
    setBusy(true);
    const ext = file.name.split(".").pop();
    const path = `${brand.slug}/${crypto.randomUUID()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
    const { error } = await supabase.storage.from("logo-branduri").upload(path, file);
    setBusy(false);
    if (error) return setError(error.message);
    setImages((x) => ({ ...x, [field]: supabase.storage.from("logo-branduri").getPublicUrl(path).data.publicUrl }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setSaved(false); setBusy(true);
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim() || null;
    const { error } = await supabase.from("branduri").update({
      nume: String(f.get("nume")).trim(),
      tara: text("tara"),
      site_web: text("site_web"),
      descriere_scurta: text("descriere_scurta"),
      descriere: text("descriere"),
      logo_url: images.logo_url || null,
      imagine_url: images.imagine_url || null,
      partener: f.get("partener") === "on",
      ordine: Number(f.get("ordine") || 0),
    }).eq("id", brand.id);
    setBusy(false);
    if (error) return setError(error.message);
    setSaved(true);
    router.refresh();
  }

  const imageField = (field: Img, label: string, hint: string) => (
    <div className="text-sm font-medium">
      {label} <span className="font-normal text-slate-500">{hint}</span>
      <div className="mt-1 flex items-center gap-4">
        {images[field] && <img src={images[field]} alt="" className="h-16 w-24 rounded border border-slate-200 bg-white object-contain" />}
        <input type="file" accept="image/*" aria-label={label} onChange={(e) => e.target.files?.[0] && upload(field, e.target.files[0])} />
        {images[field] && <button type="button" onClick={() => setImages((x) => ({ ...x, [field]: "" }))} className="text-red-700 hover:underline">Șterge</button>}
      </div>
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-6">
      <div className="grid grid-cols-2 gap-4">
        <label className="block text-sm font-medium">Nume
          <input name="nume" required defaultValue={brand.nume} className="field mt-1" />
        </label>
        <label className="block text-sm font-medium">Țara
          <input name="tara" defaultValue={brand.tara ?? ""} placeholder="Germania" className="field mt-1" />
        </label>
      </div>
      <label className="block text-sm font-medium">Site-ul producătorului
        <input name="site_web" type="url" defaultValue={brand.site_web ?? ""} placeholder="https://…" className="field mt-1" />
      </label>
      <label className="block text-sm font-medium">Descriere scurtă
        <span className="ml-2 font-normal text-slate-500">card în pagina Furnizori și introducere (max. 300 caractere)</span>
        <textarea name="descriere_scurta" rows={2} maxLength={300} defaultValue={brand.descriere_scurta ?? ""} className="field mt-1" />
      </label>
      <label className="block text-sm font-medium">Descriere completă
        <span className="ml-2 font-normal text-slate-500">pagina brandului; separă paragrafele printr-un rând gol</span>
        <textarea name="descriere" rows={10} defaultValue={brand.descriere ?? ""} className="field mt-1" />
      </label>
      {imageField("logo_url", "Logo", "(apare pe cardul din Furnizori)")}
      {imageField("imagine_url", "Imagine de copertă", "(opțional, în capul paginii)")}
      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" name="partener" defaultChecked={brand.partener ?? true} className="h-4 w-4" />
          Apare în pagina Furnizori
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">Ordine
          <input name="ordine" type="number" step="1" defaultValue={brand.ordine ?? 0} className="field w-20" />
        </label>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {saved && <p role="status" className="text-sm text-emerald-700">Salvat.</p>}
      <button className="btn" disabled={busy}>Salvează brandul</button>
    </form>
  );
}
