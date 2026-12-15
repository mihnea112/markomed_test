import ProductForm from "@/components/admin/ProductForm";
import { createClient } from "@/lib/admin/supabase-server";

export default async function NewProduct() {
  const supabase = await createClient();
  const { data: brands } = await supabase.from("branduri").select("*").order("nume");
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Produs nou</h1>
      <ProductForm brands={brands ?? []} />
    </div>
  );
}
