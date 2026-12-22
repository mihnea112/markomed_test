import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const heading = "mb-4 text-sm font-semibold text-teal-300";
const link = "transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 pb-8 pt-16 text-white dark:border-slate-800 dark:bg-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <img src="/logo_white.png" alt="MARKO MED" className="mb-4 h-8 w-auto" />
            <p className="max-w-xs text-sm text-slate-300">
              Distribuitor de lasere și echipamente medicale din Europa, pentru medicii din România.
            </p>
          </div>

          <div>
            <h2 className={heading}>Navigare</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="/about" className={link}>Despre noi</Link></li>
              <li><Link href="/catalog" className={link}>Produse</Link></li>
              <li><Link href="/partners" className={link}>Furnizori</Link></li>
              <li><Link href="/contact" className={link}>Contact</Link></li>
              <li><Link href="/protectie-date" className={link}>Protecția datelor</Link></li>
            </ul>
          </div>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-teal-300" aria-hidden="true" />
                <span>Strada I. Văcărescu, Nr. 19, ap. 4,<br />300182 Timișoara, România</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-teal-300" aria-hidden="true" />
                <a href="tel:+40723174945" className={link}>0723 174 945</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-teal-300" aria-hidden="true" />
                <a href="mailto:office@markomed.ro" className={link}>office@markomed.ro</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} MARKO MED. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  );
}
