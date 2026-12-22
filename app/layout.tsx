import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import ThemeShell from "@/components/ThemeShell";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL("https://markomed.ro"),
  alternates: { canonical: "./" },
  title: { default: "MARKO MED", template: "%s | MARKO MED" },
  description: "Tehnologie medicală de avangardă — MARKO MED",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ro"
      className={manrope.variable}
    >
      <body className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 transition-colors duration-300">
        <ThemeShell>{children}</ThemeShell>
      </body>
    </html>
  );
}
