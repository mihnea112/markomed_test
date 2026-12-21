import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Download } from "lucide-react";
import ProductMiniCard from "@/components/ProductMiniCard";
import { fetchBrand, fetchSpecialties, fetchSpecialty, youtubeEmbed } from "@/lib/branduri";
import { featuredRank, fetchProducts } from "@/lib/products";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string; specialitate: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug, specialitate } = await params;
  const brand = await fetchBrand(slug);
  const spec = brand && (await fetchSpecialty(brand.id, specialitate));
  return { title: spec ? `${spec.name} – ${brand!.name}` : "Specialitate", description: spec?.summary };
}

const h2 = "text-2xl font-bold text-slate-900 dark:text-white";

export default async function SpecialtyPage({ params }: Props) {
  const { slug, specialitate } = await params;
  const brand = await fetchBrand(slug);
  if (!brand) notFound();
  const spec = await fetchSpecialty(brand.id, specialitate);
  if (!spec) notFound();

  const [others, all] = await Promise.all([fetchSpecialties(brand.id), fetchProducts()]);
  const products = spec.productIds.map((id) => all.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p).sort((a, b) => featuredRank(a) - featuredRank(b));
  const paragraphs = (spec.howItWorks ?? "").split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="animate-fade-in min-h-screen bg-slate-50 dark:bg-background-dark pb-20">
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800">
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 py-3 text-sm text-slate-600 dark:text-slate-300">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-accent">Acasă</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li><Link href="/partners" className="hover:text-accent">Furnizori</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li><Link href={`/branduri/${slug}`} className="hover:text-accent">{brand.name}</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li className="font-medium text-slate-900 dark:text-white">{spec.name}</li>
          </ol>
        </nav>
      </div>

      <header className="bg-white dark:bg-surface-dark">
        <div className={`max-w-7xl mx-auto grid gap-10 px-6 py-14 ${spec.image ? "lg:grid-cols-2 lg:items-center" : ""}`}>
          <div>
            <p className="text-sm font-semibold text-accent">{brand.name} · {spec.name}</p>
            <h1 className="mt-2 text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">{spec.title ?? spec.name}</h1>
            {spec.summary && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{spec.summary}</p>}
          </div>
          {spec.image && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white">
              <img src={spec.image} alt="" className="h-full max-h-80 w-full object-cover" />
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {paragraphs.length > 0 && (
          <section className="mt-14 max-w-3xl">
            <h2 className={h2}>Cum funcționează</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {paragraphs.map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
            </div>
          </section>
        )}

        {spec.benefits.length > 0 && (
          <section className="mt-14">
            <h2 className={h2}>Beneficii</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {spec.benefits.map((b, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark p-4 text-slate-700 dark:text-slate-200">
                  <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  {b}
                </li>
              ))}
            </ul>
          </section>
        )}

        {spec.videos.length > 0 && (
          <section className="mt-14">
            <h2 className={h2}>Videoclipuri</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {spec.videos.map((v, i) => {
                const embed = youtubeEmbed(v);
                return embed ? (
                  <div key={i} className="aspect-video overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-black">
                    <iframe src={embed} title={`Video ${i + 1}: ${spec.name}`} loading="lazy" allowFullScreen className="h-full w-full" />
                  </div>
                ) : (
                  <a key={i} href={v} target="_blank" rel="noreferrer" className="font-semibold text-accent hover:underline underline-offset-4">Video {i + 1}</a>
                );
              })}
            </div>
          </section>
        )}

        {products.length > 0 && (
          <section className="mt-14">
            <h2 className={h2}>Produse folosite</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => <ProductMiniCard key={p.id} product={p} />)}
            </div>
          </section>
        )}

        {spec.faq.length > 0 && (
          <section className="mt-14 max-w-3xl">
            <h2 className={h2}>Întrebări frecvente</h2>
            <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark">
              {spec.faq.map((q, i) => (
                <details key={i} className="group p-5">
                  <summary className="cursor-pointer list-none font-semibold text-slate-900 dark:text-white marker:hidden">{q.question}</summary>
                  <p className="mt-3 whitespace-pre-line text-slate-600 dark:text-slate-300">{q.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {spec.brochure && (
          <a href={spec.brochure} target="_blank" rel="noreferrer" className="mt-14 inline-flex items-center gap-2 rounded-md border border-primary px-5 py-3 font-semibold text-accent hover:bg-primary hover:text-white transition-colors">
            <Download size={18} /> Descarcă broșura
          </a>
        )}

        {others.length > 1 && (
          <section className="mt-16">
            <h2 className={h2}>Alte domenii {brand.name}</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {others.filter((o) => o.slug !== spec.slug).map((o) => (
                <li key={o.id}>
                  <Link href={`/branduri/${slug}/${o.slug}`} className="inline-block rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-primary hover:text-accent">
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary p-8 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold">Vrei să afli mai mult despre {spec.name.toLowerCase()}?</h2>
            <p className="mt-1 text-white/90">Cere o ofertă sau o demonstrație de la echipa MARKO MED.</p>
          </div>
          <Link href="/contact" className="rounded-md bg-white px-6 py-3 font-semibold text-primary hover:bg-slate-100">Contactează-ne</Link>
        </section>

        <p className="mt-10 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Conținutul acestei pagini este destinat exclusiv profesioniștilor din domeniul sănătății și nu înlocuiește consultul medical.
        </p>
      </main>
    </div>
  );
}
