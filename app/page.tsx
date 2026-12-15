import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchProducts, formatPrice } from "@/lib/products";
import { fetchBrand, fetchSpecialties } from "@/lib/branduri";

export const revalidate = 60;

export const metadata = {
  title: "MARKO MED | Tehnologie Medicală de Avangardă",
  description:
    "Distribuitor de tehnologie medicală laser în România. Partenerul tău de încredere pentru inovație și excelență.",
};

// Spec line per Biolitec laser (from biolitec.com); text comes from the product in the database.
const laserSpecs: Record<string, string> = {
  "leonardo-mini-blue": "445 nm • ORL",
  "leonardo-mini": "1470 nm sau dual • cabinet",
  "leonardo-duster": "TFL • urologie",
};

const lasers = [
  {
    name: "Mini Blue (445nm)",
    spec: "10W • 445nm",
    text: "Precizie ridicată și control excelent al țesutului — ideal pentru proceduri care cer finețe și vizibilitate.",
  },
  {
    name: "Mini Dual (2 lungimi de undă)",
    spec: "16W • Dual wavelength",
    text: "Flexibilitate maximă într-un format compact — adaptabil pentru mai multe indicații și protocoale.",
  },
  {
    name: "Duster (TFL)",
    spec: "TFL • urologie",
    text: "Optimizat pentru litotriție și fragmentare eficientă — performanță ridicată în flux clinic.",
  },
];

const values = [
  "Integritate în parteneriate",
  "Excelență în servicii",
  "Inovație continuă",
  "Responsabilitate față de pacientul final",
];

const fields = ["Dermatologie", "Chirurgie Plastică", "Ginecologie", "Medicină Estetică"];

const partners = [
  { name: "Biolitec", country: "Germania", style: "font-bold text-blue-800" },
  { name: "RIBCAP", country: "Elveția", style: "font-bold text-slate-800" },
  { name: "elicina", country: "Chile", style: "font-bold text-green-800" },
  { name: "INVITALIS", country: "Germania", style: "font-bold text-blue-900" },
  { name: "NOUVAG", country: "Elveția", style: "font-bold text-teal-700" },
  { name: "SCORE", country: "Olanda", style: "font-bold text-slate-900" },
];

const certifications = [
  ["CE", "Medical Certified"],
  ["ISO", "9001:2015"],
  ["ISO", "13485"],
];

const wrap = "max-w-7xl mx-auto px-6";
const h2 = "text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance";
const body = "text-slate-600 dark:text-slate-300 leading-relaxed";
const rule = "border-slate-300 dark:border-slate-700";
const more = "inline-flex items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline";
const lift = "transition-transform duration-200 hover:-translate-y-0.5";
const btn = "inline-flex items-center justify-center rounded-md px-6 py-3.5 font-semibold transition active:scale-[0.98]";

export default async function HomePage() {
  const [allProducts, biolitec, biolitecProducts] = await Promise.all([fetchProducts(), fetchBrand("biolitec"), fetchProducts("biolitec")]);
  const products = allProducts.slice(0, 4);
  const specialties = biolitec ? (await fetchSpecialties(biolitec.id)).slice(0, 8) : [];
  const featuredLasers = Object.keys(laserSpecs)
    .map((slug) => biolitecProducts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => ({ name: p.name, spec: laserSpecs[p.slug], text: p.shortDesc ?? p.desc ?? "", href: `/product/${p.slug}` }));
  const laserList = featuredLasers.length === 3 ? featuredLasers : lasers.map((l) => ({ ...l, href: "/product/leonardo" }));
  const areas = specialties.length
    ? specialties.map((sp) => ({ name: sp.name, href: `/branduri/biolitec/${sp.slug}` as string | undefined }))
    : fields.map((name) => ({ name, href: undefined as string | undefined }));

  return (
    <div>
      {/* 1. Hero: the original banner (background, logo), with the product named in the h1 */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/bg.png" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950/90" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 py-16 text-center text-white">
          <div className="animate-fade-in-up">
            <img src="/logo_white.png" alt="MARKO MED" className="mx-auto h-auto w-64 md:w-[24rem]" />
            <div className="mx-auto mb-5 mt-6 h-1.5 w-32 rounded-full bg-gradient-to-r from-teal-400 to-teal-600" />
            <h1 className="text-lg font-light uppercase tracking-[0.2em] text-teal-50 md:text-2xl">
              Lasere medicale pentru medicii din România
            </h1>
          </div>
          <div className="mx-auto mt-8 max-w-3xl animate-fade-in-up delay-100">
            <p className="text-lg font-light leading-relaxed text-slate-200 md:text-xl">
              De peste două decenii aducem tehnologie laser germană și elvețiană în cabinete și clinici.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/catalog" className={`${btn} bg-primary text-lg text-white hover:bg-primary-hover`}>Vezi catalogul</Link>
              <Link href="/contact" className={`${btn} border border-white/30 bg-white/10 text-lg text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20`}>Cere ofertă</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Biolitec lasers */}
      <section className={`border-t ${rule} py-20 md:py-28`}>
        <div className={wrap}>
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className={h2}>Laserele LEONARDO de la Biolitec</h2>
            <div>
              <p className={body}>Trei sisteme din gama germană, pentru specialități diferite.</p>
              <Link href="/branduri/biolitec" className={`mt-3 ${more}`}>
                Vezi Biolitec și domeniile de aplicare <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {laserList.map((laser, i) => (
              <li key={laser.name}>
                <Link href={laser.href} className={`group flex h-full flex-col rounded-2xl border ${rule} bg-white p-7 dark:bg-surface-dark ${lift} hover:border-primary`}>
                  <span className="text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, "0")} · {laser.spec}</span>
                  <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">{laser.name}</h3>
                  <p className={`mt-3 line-clamp-4 ${body}`}>{laser.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-accent">
                    Detalii <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Recommended products */}
      <section className={`border-t ${rule} bg-white py-20 dark:bg-surface-dark md:py-28`}>
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={h2}>Produse recomandate</h2>
            <Link href="/catalog" className={more}>Vezi toate produsele <ArrowRight size={18} /></Link>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.id}>
                <Link href={`/product/${p.slug}`} className={`group flex h-full flex-col overflow-hidden rounded-2xl border ${rule} ${lift} hover:border-primary`}>
                  <div className="flex aspect-square items-center justify-center overflow-hidden bg-white p-6">
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
                    ) : (
                      <span className="text-center font-bold text-slate-400">{p.name}</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-sm text-slate-600 dark:text-slate-300">{p.brand}</span>
                    <span className="mt-1 font-bold text-slate-900 dark:text-white">{p.name}</span>
                    <span className="mt-auto pt-4 font-semibold text-slate-900 dark:text-white tabular-nums">
                      {p.oldPrice && <s className="mr-2 text-sm font-normal text-slate-600 dark:text-slate-300">{formatPrice(p.oldPrice)}</s>}
                      {p.price ? formatPrice(p.price) : "Cere ofertă"}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Mission: the type moment */}
      <section className="bg-teal-950 py-20 text-white md:py-28">
        <div className={wrap}>
          <div aria-hidden="true" className="flex h-14 items-center gap-2">
            {["h-14", "h-10", "h-12", "h-14", "h-12", "h-10"].map((height, i) => (
              <span key={i} className={`w-1.5 ${height} ${i === 2 ? "translate-y-1 bg-teal-300" : "bg-white/40"}`} />
            ))}
          </div>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-lg font-semibold text-teal-300">Misiune</h2>
              <p className="mt-4 text-balance text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
                Să facilităm accesul medicilor din România la cele mai performante tehnologii laser,
                contribuind astfel la ridicarea standardelor actului medical.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img src="/img/photo-f191600768.webp" width={960} height={640} loading="lazy" decoding="async" alt="Doi chirurgi în sala de operație" className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
            </div>
          </div>
          <div className="mt-14 grid gap-10 border-t border-white/20 pt-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-lg font-semibold text-teal-300">Viziune</h2>
              <p className="mt-4 text-xl leading-relaxed text-teal-50 md:text-2xl">
                Să devenim liderul incontestabil și prima alegere a profesioniștilor din sănătate
                pentru soluții integrate de tehnologie medicală avansată.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-teal-300">Valori</h2>
              <ul className="mt-2 divide-y divide-white/20 text-xl font-semibold md:text-2xl">
                {values.map((value) => <li key={value} className="py-3.5">{value}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Specialties */}
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className={h2}>Domenii în care activăm</h2>
            <p className={body}>
              {specialties.length
                ? "Soluțiile laser Biolitec acoperă mai multe specialități. Alege domeniul și vezi cum funcționează tehnologia."
                : "Expertiză multidisciplinară pentru nevoile complexe ale medicinei moderne."}
            </p>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="overflow-hidden rounded-2xl">
            <img src="/img/photo-f191582305.webp" width={960} height={640} loading="lazy" decoding="async" alt="Chirurg cu lupă frontală în timpul unei intervenții" className="h-64 w-full object-cover transition-transform duration-500 hover:scale-[1.03] lg:h-full" />
          </div>
          <ul className={`grid content-start border-t ${rule}`}>
            {areas.map((a) => {
              const inner = (
                <span className="flex items-center justify-between gap-4 text-xl font-semibold text-slate-900 dark:text-white md:text-2xl">
                  {a.name}
                  {a.href && <ArrowRight size={20} className="shrink-0 text-accent transition-transform group-hover:translate-x-1" />}
                </span>
              );
              return (
                <li key={a.name} className={`border-b ${rule}`}>
                  {a.href ? <Link href={a.href} className="group block py-5">{inner}</Link> : <div className="py-5">{inner}</div>}
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </section>

      {/* 6. Partners + certifications */}
      <section className={`border-t ${rule} bg-white py-20 dark:bg-surface-dark md:py-28`}>
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={h2}>Parteneri de încredere</h2>
              <p className={`mt-3 ${body}`}>Colaborăm cu producători europeni și internaționali.</p>
            </div>
            <Link href="/partners" className={more}>Vezi toți furnizorii <ArrowRight size={16} /></Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 dark:border-slate-700 dark:bg-slate-700 lg:grid-cols-3">
            {partners.map((partner) => (
              <li key={partner.name} className="bg-white">
                <Link href={`/branduri/${partner.name.toLowerCase()}`} className="flex h-32 flex-col items-center justify-center gap-1.5 transition-colors hover:bg-slate-50">
                  <span className={`text-2xl md:text-3xl ${partner.style}`}>{partner.name}</span>
                  <span className="text-sm text-slate-600">{partner.country}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className={`max-w-xl ${body}`}>
              Echipamentele distribuite de MARKO MED sunt certificate CE și respectă standardele europene de siguranță.
            </p>
            <ul className="flex gap-3">
              {certifications.map(([mark, label]) => (
                <li key={label} className={`rounded-md border ${rule} px-4 py-3 text-center`}>
                  <span className="block text-2xl font-bold text-accent">{mark}</span>
                  <span className="block text-xs text-slate-600 dark:text-slate-300">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-10 text-xs text-slate-600 dark:text-slate-300">
            Fotografii: Tyler Frew MD, CC BY-SA 4.0, via Wikimedia Commons.
          </p>
        </div>
      </section>
    </div>
  );
}
