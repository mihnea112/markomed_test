import Link from "next/link";

export const metadata = {
  title: "Despre noi",
  description:
    "Povestea MARKO MED: dedicare, inovație și excelență medicală. De peste 20 de ani, conectăm tehnologia de mâine cu nevoile de astăzi.",
};

const facts = [
  ["2003", "anul înființării"],
  ["20+ ani", "de experiență continuă"],
  ["500+", "clinici partenere"],
];

const values = [
  ["Expertiză certificată", "Echipa noastră participă constant la training-uri internaționale pentru a stăpâni ultimele inovații."],
  ["Soluții personalizate", "Nu oferim o soluție unică. Analizăm nevoile specifice ale clinicii tale și recomandăm configurația potrivită."],
  ["Suport tehnic", "Asigurăm service rapid, piese de schimb și mentenanță preventivă pentru continuitate."],
  ["Educație continuă", "Organizăm workshop-uri și demonstrații live pentru a asigura utilizarea corectă a tehnologiei."],
  ["Parteneriat", "Rămânem alături de clienții noștri mult după finalizarea vânzării."],
  ["Integritate", "Recomandăm doar ceea ce este necesar și benefic pentru practica medicală a clientului."],
];

const wrap = "max-w-7xl mx-auto px-6";
const h2 = "text-3xl md:text-4xl font-bold text-slate-900 dark:text-white";
const body = "text-slate-600 dark:text-slate-300 leading-relaxed";
const rule = "border-slate-300 dark:border-slate-700";

export default function AboutPage() {
  return (
    <div>
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/bg.png')" }} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/50" />
        <div className={`${wrap} relative py-24 md:py-36`}>
          <h1 className="text-5xl md:text-7xl font-semibold">Povestea noastră</h1>
          <p className="mt-8 max-w-2xl text-xl md:text-2xl leading-relaxed text-slate-100">
            Dedicare, inovație și excelență medicală. De peste 20 de ani, MARKO MED este partenerul
            de încredere al medicilor din România, conectând tehnologia de mâine cu nevoile de
            astăzi.
          </p>
        </div>
      </header>

      <div className="bg-teal-950 text-white">
        <dl className={`${wrap} grid divide-y divide-white/20 sm:grid-cols-3 sm:divide-y-0 sm:divide-x`}>
          {facts.map(([value, label]) => (
            <div key={value} className="py-10 sm:px-8 sm:first:pl-0">
              <dt className="text-5xl md:text-6xl font-semibold text-teal-300 tabular-nums">{value}</dt>
              <dd className="mt-2 text-lg text-teal-50">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className={`${wrap} py-20`}>
        <h2 className={h2}>De la viziune la prezență în clinici</h2>
        <div className="mt-12 grid overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 lg:grid-cols-2">
          <article className="bg-white dark:bg-surface-dark p-8 md:p-12">
            <h3 className="font-semibold text-4xl text-accent">2003</h3>
            <p className={`mt-5 text-lg ${body}`}>
              Înființată în anul 2003, compania MARKO MED a pornit la drum cu un scop clar: să
              reducă decalajul tehnologic dintre clinicile din Occident și cele din România. Într-o
              perioadă în care tehnologia laser era o raritate, noi am ales să fim pionieri și să
              educăm piața.
            </p>
          </article>
          <article className="bg-slate-100 dark:bg-slate-800 p-8 md:p-12">
            <h3 className="font-semibold text-4xl text-accent">Astăzi</h3>
            <p className={`mt-5 text-lg ${body}`}>
              Suntem mândri să reprezentăm exclusiv producători de top la nivel global, precum
              Biolitec (Germania), și să oferim soluții complete care variază de la lasere
              chirurgicale de ultimă generație pentru flebologie și proctologie, până la
              echipamente de recuperare și protecție.
            </p>
          </article>
        </div>
      </section>

      <section className={`border-t ${rule} bg-white dark:bg-surface-dark py-20`}>
        <div className={wrap}>
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className={h2}>Valorile noastre</h2>
            <p className={`text-lg ${body}`}>
              Standarde ridicate pentru parteneri exigenți. Construim relații bazate pe încredere și
              profesionalism.
            </p>
          </div>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-200 dark:bg-slate-700 md:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, desc]) => (
              <div key={title} className="bg-background-light dark:bg-background-dark p-8 md:p-10">
                <dt className="text-2xl font-bold text-slate-900 dark:text-white">{title}</dt>
                <dd className={`mt-4 ${body}`}>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wrap} flex flex-col gap-6 py-20 md:flex-row md:items-center md:justify-between`}>
        <p className="max-w-2xl text-2xl leading-relaxed text-slate-900 dark:text-white">
          Vrei o recomandare rapidă? Spune-ne specialitatea și tipul procedurilor — revenim cu
          configurația potrivită.
        </p>
        <Link href="/contact" className="shrink-0 self-start rounded-md bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary-hover transition-colors">
          Contactează-ne
        </Link>
      </section>
    </div>
  );
}
