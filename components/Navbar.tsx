"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingCart, Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) =>
    pathname === path
      ? "text-primary border-b-2 border-primary"
      : "text-slate-600 dark:text-slate-300 hover:text-primary transition-colors";

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-surface-dark/95 backdrop-blur border-b border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="hidden md:flex items-center space-x-8 text-sm font-bold uppercase tracking-wide">
            <Link href="/" className={`${isActive("/")} py-2`}>Acasă</Link>
            <Link href="/about" className={`${isActive("/about")} py-2`}>Despre Noi</Link>
            <Link href="/catalog" className={`${isActive("/catalog")} py-2`}>Produse</Link>
            <Link href="/partners" className={`${isActive("/partners")} py-2`}>Furnizori</Link>
            <Link href="/contact" className={`${isActive("/contact")} py-2`}>Contact</Link>
          </div>

          <div className="flex md:hidden items-center" />

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 transition rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Căutare">
              <Search size={20} />
            </button>

            <button onClick={toggleDarkMode} className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 transition rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Comută tema">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 transition relative rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Coș">
              <ShoppingCart size={20} />
              <span className="absolute top-1 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold leading-none text-white bg-primary rounded-full shadow-sm">
                2
              </span>
            </button>

            <button className="md:hidden p-2 text-slate-500 dark:text-slate-400" onClick={() => setIsMobileMenuOpen((v) => !v)} aria-label="Meniu">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-slate-700">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {[
              { href: "/", label: "Acasă" },
              { href: "/about", label: "Despre Noi" },
              { href: "/catalog", label: "Produse" },
              { href: "/partners", label: "Furnizori" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
