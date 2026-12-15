import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import BrandForm from "@/components/admin/BrandForm";
import { createClient } from "@/lib/admin/supabase-server";
import type { Brand, Specialitate } from "@/lib/admin/types";

export default async function EditBrand({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: brand }, { data: specs }] = await Promise.all([
    supabase.from("branduri").select("*").eq("id", id).maybeSingle(),
    supabase.from("specialitati").select("*, specialitate_produse(produs_id)").eq("brand_id", id).order("ordine").order("nume"),
  ]);
  if (!brand) notFound();
  const specialties = (specs ?? []) as (Specialitate & { specialitate_produse: unknown[] })[];

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/brands" className="text-sm font-semibold text-primary hover:underline">← Toate brandurile</Link>
        <h1 className="mt-2 text-2xl font-bold">{(brand as Brand).nume}</h1>
        <p className="text-sm text-slate-600">Pagina publică: <code>/branduri/{(brand as Brand).slug}</code></p>
      </div>
      <BrandForm brand={brand as Brand} />

      <section className="max-w-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Specialități</h2>
            <p className="text-sm text-slate-600">Pagini pe domenii medicale (ex. flebologie, ORL). Lasă lista goală dacă brandul are o singură pagină.</p>
          </div>
          <Link href={`/admin/brands/${id}/specialities/new`} className="btn shrink-0"><Plus size={16} /> Specialitate nouă</Link>
        </div>
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {specialties.map((s) => (
            <li key={s.id} className="flex items-center justify-between px-4 py-3">
              <Link href={`/admin/brands/${id}/specialities/${s.id}`} className="font-medium text-primary hover:underline">{s.nume}</Link>
              <span className="flex items-center gap-4 text-sm text-slate-600">
                {s.specialitate_produse.length} produse
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${s.publicat ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
                  {s.publicat ? "Publicat" : "Ciornă"}
                </span>
              </span>
            </li>
          ))}
          {!specialties.length && <li className="px-4 py-6 text-sm text-slate-600">Nicio specialitate încă.</li>}
        </ul>
      </section>
    </div>
  );
}
