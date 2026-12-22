import Link from "next/link";
import { notFound } from "next/navigation";
import BuyControls from "@/components/BuyControls";
import { fetchProduct } from "@/lib/products";
import { fetchProductSpecialties } from "@/lib/branduri";

type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await fetchProduct(id);
  if (!product) notFound();
  return { title: product.name, description: (product.shortDesc ?? product.desc)?.slice(0, 160) };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await fetchProduct(id);
  if (!product) notFound();
  const specialties = await fetchProductSpecialties(product.id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link href="/catalog" className="text-sm font-semibold text-accent hover:underline underline-offset-4">
        ← Înapoi la catalog
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white p-8">
          {product.image ? (
            <img src={product.image} alt={product.name} className="mx-auto aspect-square w-full object-contain" />
          ) : (
            <div className="flex aspect-square items-center justify-center text-center text-xl font-bold text-slate-600">{product.name}</div>
          )}
        </div>
        <div className="self-center">
          <Link href={`/branduri/${product.brandSlug}`} className="font-semibold text-accent hover:underline underline-offset-4">{product.brand}</Link>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">{product.name}</h1>
          {(product.shortDesc ?? product.desc) && <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{product.shortDesc ?? product.desc}</p>}
          <div className="mt-8 max-w-md border-t border-slate-200 dark:border-slate-700 pt-6">
            <BuyControls product={product} />
          </div>
          {specialties.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Utilizat în</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {specialties.map((sp) => (
                  <li key={sp.slug}>
                    <Link href={`/branduri/${sp.brandSlug}/${sp.slug}`} className="inline-block rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-primary hover:text-accent">
                      {sp.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {product.documents.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Documente</h2>
              <ul className="mt-3 space-y-2">
                {product.documents.map((d) => (
                  <li key={d.id}>
                    <a href={d.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-accent hover:underline underline-offset-4">
                      {d.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {product.type === "purchasable" && <Link href="/checkout" className="mt-6 inline-block text-sm font-semibold text-accent hover:underline underline-offset-4">
            Vezi coșul
          </Link>}
        </div>
      </div>
      {product.desc && product.desc !== product.shortDesc && (
        <section className="mt-14 max-w-3xl border-t border-slate-200 dark:border-slate-700 pt-10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Descriere</h2>
          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-slate-600 dark:text-slate-300">{product.desc}</p>
        </section>
      )}
    </div>
  );
}
