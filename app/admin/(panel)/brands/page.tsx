import BrandManager from "@/components/admin/BrandManager";
import { createClient } from "@/lib/admin/supabase-server";

export default async function BrandsPage() {
  const supabase = await createClient();
  const [{ data: brands }, { data: prods }] = await Promise.all([
    supabase.from("branduri").select("*").order("nume"),
    supabase.from("produse").select("brand_id"),
  ]);
  const usage: Record<string, number> = {};
  prods?.forEach((p) => (usage[p.brand_id] = (usage[p.brand_id] ?? 0) + 1));
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Branduri</h1>
      <BrandManager brands={brands ?? []} usage={usage} />
    </div>
  );
}
