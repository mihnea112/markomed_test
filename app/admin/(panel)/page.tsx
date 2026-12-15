import Link from "next/link";
import { createClient } from "@/lib/admin/supabase-server";
import { STAGES } from "@/lib/admin/leads";

export default async function Dashboard() {
  const supabase = await createClient();
  const [{ data: leads }, { count: products }, { data: stocks }] = await Promise.all([
    supabase.from("leaduri").select("stare"),
    supabase.from("produse").select("*", { count: "exact", head: true }),
    supabase.from("produse").select("stoc, variante_produs(stoc)").eq("tip", "de_cumparat"),
  ]);
  // Low stock: each variant at or under 3, or a variant-less product at or under 3.
  const lowStock = (stocks ?? []).reduce(
    (n, p) => n + (p.variante_produs.length ? p.variante_produs.filter((v) => v.stoc <= 3).length : p.stoc != null && p.stoc <= 3 ? 1 : 0),
    0,
  );
  const counts = Object.fromEntries(STAGES.map((s) => [s.key, 0]));
  leads?.forEach((l) => (counts[l.stare] += 1));

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Panou</h1>
      <section>
        <h2 className="mb-3 font-semibold">Lead-uri pe etape</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {STAGES.map((s) => (
            <Link key={s.key} href="/admin/leads" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-primary">
              <p className="flex items-center gap-2 text-sm text-slate-600"><span className={`h-2 w-2 rounded-full ${s.dot}`} />{s.label}</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">{counts[s.key]}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="grid max-w-md grid-cols-2 gap-3">
        <Link href="/admin/products" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-primary">
          <p className="text-sm text-slate-600">Produse</p><p className="text-2xl font-bold tabular-nums">{products ?? 0}</p>
        </Link>
        <Link href="/admin/products" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-primary">
          <p className="text-sm text-slate-600">Stoc redus (≤ 3)</p><p className="text-2xl font-bold tabular-nums">{lowStock}</p>
        </Link>
      </section>
    </div>
  );
}
