import { notFound } from "next/navigation";
import DocumentManager from "@/components/admin/DocumentManager";
import ProductForm from "@/components/admin/ProductForm";
import { createClient } from "@/lib/admin/supabase-server";
import type { DocumentProdus, Produs, VariantaProdus } from "@/lib/admin/types";

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: product }, { data: brands }, { data: docs }, { data: variants }] = await Promise.all([
    supabase.from("produse").select("*").eq("id", id).maybeSingle(),
    supabase.from("branduri").select("*").order("nume"),
    supabase.from("documente_produs").select("*").eq("produs_id", id).order("ordine").order("creat_la"),
    supabase.from("variante_produs").select("*").eq("produs_id", id).order("ordine").order("creat_la"),
  ]);
  if (!product) notFound();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{(product as Produs).nume}</h1>
      <ProductForm product={product as Produs} brands={brands ?? []} variants={(variants ?? []) as VariantaProdus[]} />
      <DocumentManager productId={id} documents={(docs ?? []) as DocumentProdus[]} />
    </div>
  );
}
