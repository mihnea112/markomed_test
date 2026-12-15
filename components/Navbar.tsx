"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingCart, Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const links = [
  { href: "/", label: "Acasă" },
  { href: "/about", label: "Despre Noi" },
  { href: "/catalog", label: "Produse" },
  { href: "/partners", label: "Furnizori" },
  { href: "/contact", label: "Contact" },
];

const iconButton =
  "relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors";

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const pathname = usePathname();
  const { count } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const linkClass = (path: string) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
      pathname === path
        ? "bg-primary text-white"
        : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-20 items-center justify-between gap-2 sm:gap-4">
        <Link href="/" aria-label="MARKO MED — Acasă" className="shrink-0">
          <img src="/logo.png" alt="MARKO MED" className="h-12 sm:h-16 w-auto dark:hidden" />
          <img src="/logo_white.png" alt="MARKO MED" className="hidden h-12 sm:h-16 w-auto dark:block" />
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button className={iconButton} aria-label="Căutare">
            <Search size={20} />
          </button>
          <button onClick={toggleDarkMode} className={iconButton} aria-label="Comută tema">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link href="/checkout" className={iconButton} aria-label={`Coș, ${count} produse`}>
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            className={`${iconButton} lg:hidden`}
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Meniu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden flex flex-col gap-1 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark px-4 py-4">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={linkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
