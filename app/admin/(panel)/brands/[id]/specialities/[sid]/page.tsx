import Link from "next/link";
import { notFound } from "next/navigation";
import SpecialtyForm from "@/components/admin/SpecialtyForm";
import { createClient } from "@/lib/admin/supabase-server";
import type { Specialitate } from "@/lib/admin/types";

export default async function EditSpecialty({ params }: { params: Promise<{ id: string; sid: string }> }) {
  const { id, sid } = await params;
  const supabase = await createClient();
  const [{ data: brand }, { data: spec }, { data: prods }, { data: links }] = await Promise.all([
    supabase.from("branduri").select("id, nume").eq("id", id).maybeSingle(),
    supabase.from("specialitati").select("*").eq("id", sid).eq("brand_id", id).maybeSingle(),
    supabase.from("produse").select("id, nume, brand_id, branduri(nume)").order("nume"),
    supabase.from("specialitate_produse").select("produs_id").eq("specialitate_id", sid),
  ]);
  if (!brand || !spec) notFound();
  const products = (prods ?? []).map((p) => ({ id: p.id, nume: p.nume, brand: (p.branduri as unknown as { nume: string } | null)?.nume ?? "", sameBrand: p.brand_id === id }))
    .sort((a, b) => Number(b.sameBrand) - Number(a.sameBrand));
  return (
    <div className="space-y-4">
      <Link href={`/admin/brands/${id}`} className="text-sm font-semibold text-primary hover:underline">← {brand.nume}</Link>
      <h1 className="text-2xl font-bold">{(spec as Specialitate).nume}</h1>
      <SpecialtyForm brandId={id} specialty={spec as Specialitate} products={products} selected={(links ?? []).map((l) => l.produs_id)} />
    </div>
  );
}
