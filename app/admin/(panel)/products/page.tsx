import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/admin/supabase-server";
import type { Produs } from "@/lib/admin/types";

export default async function ProductsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("produse").select("*, branduri(nume), variante_produs(stoc)").order("actualizat_la", { ascending: false });
  const products = (data ?? []) as Produs[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Produse</h1>
        <Link href="/admin/products/new" className="btn"><Plus size={16} /> Produs nou</Link>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">Produs</th>
              <th className="px-4 py-3 font-semibold">Brand</th>
              <th className="px-4 py-3 font-semibold">Tip</th>
              <th className="px-4 py-3 font-semibold">Preț</th>
              <th className="px-4 py-3 font-semibold">Stoc</th>
              <th className="px-4 py-3 font-semibold">Stare</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3 font-medium text-primary hover:underline">
                    {p.imagine_url && <img src={p.imagine_url} alt="" className="h-9 w-9 rounded border border-slate-200 object-contain" />}
                    {p.nume}
                  </Link>
                </td>
                <td className="px-4 py-3">{p.branduri?.nume}</td>
                <td className="px-4 py-3">{p.tip === "de_cumparat" ? "De cumpărat" : "La ofertă"}</td>
                <td className="px-4 py-3 tabular-nums">{p.pret != null ? `${p.pret} ${p.moneda}` : "—"}</td>
                <td className="px-4 py-3 tabular-nums">{p.tip !== "de_cumparat" ? "—" : p.variante_produs?.length ? `${p.variante_produs.reduce((s, v) => s + v.stoc, 0)} (${p.variante_produs.length} variante)` : (p.stoc ?? "—")}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.publicat ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
                    {p.publicat ? "Publicat" : "Ciornă"}
                  </span>
                </td>
              </tr>
            ))}
            {!products.length && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-600">Niciun produs încă.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
