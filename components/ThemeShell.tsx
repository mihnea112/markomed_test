"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ThemeShell({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  // The admin area has its own layout; no public navbar/footer.
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode((v) => !v)} />
      <div className="flex-grow">{children}</div>
      <Footer />
    </div>
  );
}
