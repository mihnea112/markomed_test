import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Globe } from "lucide-react";
import ProductMiniCard from "@/components/ProductMiniCard";
import { fetchBrand, fetchSpecialties } from "@/lib/branduri";
import { fetchProducts } from "@/lib/products";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const brand = await fetchBrand((await params).slug);
  return { title: brand?.name ?? "Brand", description: brand?.shortDesc };
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = await fetchBrand(slug);
  if (!brand) notFound();
  const [specialties, products] = await Promise.all([fetchSpecialties(brand.id), fetchProducts(slug)]);
  const paragraphs = (brand.desc ?? "").split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="animate-fade-in min-h-screen bg-slate-50 dark:bg-background-dark pb-20">
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800">
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 py-3 text-sm text-slate-600 dark:text-slate-300">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-accent">Acasă</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li><Link href="/partners" className="hover:text-accent">Furnizori</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li className="font-medium text-slate-900 dark:text-white">{brand.name}</li>
          </ol>
        </nav>
      </div>

      <header className="bg-white dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto grid gap-10 px-6 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            {brand.country && <p className="text-sm font-semibold text-accent">{brand.country}</p>}
            <h1 className="mt-2 text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">{brand.name}</h1>
            {brand.shortDesc && <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{brand.shortDesc}</p>}
            {brand.website && (
              <a href={brand.website} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline underline-offset-4">
                <Globe size={16} /> Site-ul producătorului
              </a>
            )}
          </div>
          {(brand.cover || brand.logo) && (
            <div className="flex items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-700 bg-white p-8">
              <img src={brand.cover ?? brand.logo} alt={brand.cover ? "" : `${brand.name} logo`} className="max-h-64 w-full object-contain" />
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {paragraphs.length > 0 && (
          <section className="mt-14 max-w-3xl">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Despre {brand.name}</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {paragraphs.map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
            </div>
          </section>
        )}

        {specialties.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Domenii de aplicare</h2>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">Alege specialitatea medicală și vezi cum sunt folosite soluțiile {brand.name}.</p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {specialties.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/branduri/${slug}/${s.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40"
                  >
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-accent">{s.name}</h3>
                    {s.summary && <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600 dark:text-slate-300">{s.summary}</p>}
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Află mai multe <ArrowRight size={16} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {products.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Produse {brand.name}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => <ProductMiniCard key={p.id} product={p} />)}
            </div>
          </section>
        )}

        <section className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary p-8 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold">Ai nevoie de o ofertă sau de consultanță?</h2>
            <p className="mt-1 text-white/90">Echipa MARKO MED te ajută să alegi soluția potrivită.</p>
          </div>
          <Link href="/contact" className="rounded-md bg-white px-6 py-3 font-semibold text-primary hover:bg-slate-100">Contactează-ne</Link>
        </section>
      </main>
    </div>
  );
}
