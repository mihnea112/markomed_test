import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { fetchBrands, fetchProducts } from "@/lib/products";
import BuyControls from "@/components/BuyControls";

export const metadata = {
  title: "Catalog",
  description:
    "Catalog de produse MARKO MED — lasere medicale, accesorii și produse de recuperare.",
};

export const revalidate = 60;

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  const { brand } = await searchParams;
  const [brands, products] = await Promise.all([fetchBrands(), fetchProducts(brand)]);

  return (
    <div className="animate-fade-in min-h-screen bg-slate-50 dark:bg-background-dark pb-20">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 mb-8">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <nav className="flex text-sm text-slate-600 dark:text-slate-300">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="hover:text-accent">
                  Acasă
                </Link>
              </li>
              <li>
                <ChevronRight size={14} />
              </li>
              <li>
                <span className="hover:text-accent cursor-pointer">
                  Catalog
                </span>
              </li>
              <li>
                <ChevronRight size={14} />
              </li>
              <li>
                <span className="text-slate-900 dark:text-white font-medium">
                  Toate Produsele
                </span>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
            Catalog de Produse
          </h1>
          <div className="flex flex-wrap gap-3">
            {[{ name: "Toate", slug: undefined }, ...brands].map((b) => {
              const active = b.slug === brand;
              return (
                <Link
                  key={b.name}
                  href={b.slug ? `/catalog?brand=${b.slug}` : "/catalog"}
                  aria-current={active ? "page" : undefined}
                  className={`px-5 py-2 rounded-full font-medium shadow-sm transition ${
                    active
                      ? "bg-primary text-white hover:bg-primary-hover"
                      : "bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary hover:text-accent"
                  }`}
                >
                  {b.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            <p className="mb-6 text-sm text-slate-600 dark:text-slate-300">
              <strong>{products.length}</strong> {products.length === 1 ? "produs" : "produse"}
            </p>

            {products.length === 0 && <p className="text-slate-600 dark:text-slate-300">Nu am găsit produse.</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/40 hover:-translate-y-0.5 transition-[border-color,transform] duration-200 flex flex-col overflow-hidden"
                >
                  {/* Product Image */}
                  <div className="relative h-64 bg-slate-100 dark:bg-slate-800 overflow-hidden p-4 flex items-center justify-center">
                    {product.tag && (
                      <span
                        className={`absolute top-3 left-3 ${product.tagColor} text-white text-xs font-semibold px-2 py-1 rounded`}
                      >
                        {product.tag}
                      </span>
                    )}

                    <Link
                      href={`/product/${product.slug}`}
                      className="w-full h-full flex items-center justify-center"
                    >
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full object-contain group-hover:scale-[1.03] transition-transform duration-500 mix-blend-multiply dark:mix-blend-normal"
                        />
                      ) : (
                        <span className="px-4 text-center text-sm font-semibold text-slate-600">{product.name}</span>
                      )}
                    </Link>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 flex flex-col flex-1">
                    <Link href={`/branduri/${product.brandSlug}`} className="text-sm text-accent font-medium mb-1 hover:underline">
                      {product.brand}
                    </Link>

                    <Link href={`/product/${product.slug}`}>
                      <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2 leading-tight hover:text-accent transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    {(product.shortDesc ?? product.desc) && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 line-clamp-2">
                        {product.shortDesc ?? product.desc}
                      </p>
                    )}

                    <div className="mt-auto border-t border-slate-200 dark:border-slate-700 pt-4">
                      <BuyControls product={product} showQuoteForm={false} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}