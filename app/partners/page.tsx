import React from "react";
import { Verified, Globe, Handshake, ArrowRight } from "lucide-react";
import Link from "next/link";
import { fetchPartners } from "@/lib/branduri";

export const metadata = {
  title: "Parteneri",
  description:
    "Parteneri internaționali MARKO MED — producători de elită în tehnologia medicală. Distribuție exclusivă în România.",
};

export const revalidate = 60;

export default async function PartnersPage() {
  const partners = await fetchPartners();

  return (
    <div className="animate-fade-in">
      <header className="relative bg-white dark:bg-surface-dark pt-16 pb-12 overflow-hidden">
        <div className="absolute inset-0 opacity-5 dark:opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] dark:invert"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Parteneri internaționali
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
              MARKO MED este distribuitor exclusiv în România pentru producători
              de elită în domeniul tehnologiei medicale. Aducem inovația mai
              aproape de pacienți prin parteneriate strategice de lungă durată.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-6">
              <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                <Verified className="text-accent mr-2" size={18} />
                Calitate Certificată
              </div>
              <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                <Globe className="text-accent mr-2" size={18} />
                Branduri Globale
              </div>
              <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                <Handshake className="text-accent mr-2" size={18} />
                Parteneriate Exclusive
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="py-16 bg-slate-50 dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.length === 0 && <p className="text-slate-600 dark:text-slate-300">Furnizorii vor apărea în curând.</p>}
            {partners.map((partner) => (
              <Link
                key={partner.id}
                href={`/branduri/${partner.slug}`}
                className="group bg-surface-light dark:bg-surface-dark rounded-2xl hover:border-primary/40 hover:-translate-y-0.5 transition-[border-color,transform] duration-200 overflow-hidden border border-slate-200 dark:border-slate-700 flex flex-col"
              >
                <div className="h-48 bg-white flex items-center justify-center p-8 border-b border-slate-100 dark:border-slate-700 relative">
                  {partner.country && (
                    <span className="absolute top-4 right-4 bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded font-medium">
                      {partner.country}
                    </span>
                  )}
                  {partner.logo ? (
                    <img src={partner.logo} alt={`${partner.name} logo`} className="max-h-16 w-auto object-contain" />
                  ) : (
                    <span className="text-3xl font-semibold text-slate-800">{partner.name}</span>
                  )}
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-accent transition-colors">{partner.name}</h2>
                  {partner.shortDesc && <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-1">{partner.shortDesc}</p>}
                  <span className="inline-flex items-center justify-center w-full px-4 py-3 border border-primary text-sm font-medium rounded-md text-accent group-hover:bg-primary group-hover:text-white transition-colors">
                    Află mai multe
                    <ArrowRight size={16} className="ml-2" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <section className="bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Doriți să deveniți partener?
            </h2>
            <p className="text-white/90 text-sm md:text-base max-w-xl">
              Suntem mereu în căutarea unor noi colaborări pentru a extinde
              portofoliul de soluții medicale premium în România.
            </p>
          </div>

          <div>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-slate-100 transition-colors shadow-md"
            >
              Contactați-ne
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}