import ProductDetailClient from "@/components/ProductDetailClient";

export const metadata = { title: "Produs" };

export default function ProductPage({ params }: { params: { id: string } }) {
  return <ProductDetailClient productId={params.id} />;
}
