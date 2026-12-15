import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductMiniCard({ product }: { product: Product }) {
  const from = product.variants.map((v) => v.price).filter((p): p is number => p !== undefined);
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark shadow-sm transition hover:border-primary/40 hover:shadow-lg"
    >
      <div className="flex h-48 items-center justify-center bg-white p-4">
        {product.image ? <img src={product.image} alt="" className="h-full object-contain transition-transform duration-500 group-hover:scale-105" /> : <span className="text-center text-sm font-semibold text-slate-600">{product.name}</span>}
      </div>
      <div className="flex flex-1 flex-col border-t border-slate-100 dark:border-slate-700 p-5">
        <h3 className="font-bold leading-tight text-slate-900 dark:text-white group-hover:text-accent">{product.name}</h3>
        {(product.shortDesc ?? product.desc) && (
          <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{product.shortDesc ?? product.desc}</p>
        )}
        <p className="mt-auto pt-4 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
          {product.price ? formatPrice(from.length ? Math.min(product.price, ...from) : product.price) : "Preț la cerere"}
        </p>
      </div>
    </Link>
  );
}
