import Link from "next/link";
import { notFound } from "next/navigation";
import SpecialtyForm from "@/components/admin/SpecialtyForm";
import { createClient } from "@/lib/admin/supabase-server";

export default async function NewSpecialty({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: brand }, { data: prods }] = await Promise.all([
    supabase.from("branduri").select("id, nume").eq("id", id).maybeSingle(),
    supabase.from("produse").select("id, nume, brand_id, branduri(nume)").order("nume"),
  ]);
  if (!brand) notFound();
  const products = (prods ?? []).map((p) => ({ id: p.id, nume: p.nume, brand: (p.branduri as unknown as { nume: string } | null)?.nume ?? "", sameBrand: p.brand_id === id }))
    .sort((a, b) => Number(b.sameBrand) - Number(a.sameBrand));
  return (
    <div className="space-y-4">
      <Link href={`/admin/brands/${id}`} className="text-sm font-semibold text-primary hover:underline">← {brand.nume}</Link>
      <h1 className="text-2xl font-bold">Specialitate nouă</h1>
      <SpecialtyForm brandId={id} products={products} />
    </div>
  );
}
