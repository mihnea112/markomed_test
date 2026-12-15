import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "MARKO MED Admin" },
  robots: { index: false, follow: false },
};

// Admin is always light, whatever the site's theme button says.
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ colorScheme: "light" }} className="min-h-screen bg-slate-50 text-slate-800">
      {children}
    </div>
  );
}
