import Link from "next/link";
import { Boxes, LayoutDashboard, Tag, Users } from "lucide-react";
import { createClient } from "@/lib/admin/supabase-server";
import { signOut } from "../login/actions";

const nav = [
  { href: "/admin", label: "Panou", icon: LayoutDashboard },
  { href: "/admin/products", label: "Produse", icon: Boxes },
  { href: "/admin/brands", label: "Branduri", icon: Tag },
  { href: "/admin/leads", label: "Lead-uri (CRM)", icon: Users },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: isAdmin } = await supabase.rpc("este_admin");
  const { data: { user } } = await supabase.auth.getUser();

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h1 className="text-lg font-bold">Acces interzis</h1>
          <p className="text-sm text-slate-600">
            Contul {user?.email} nu este administrator. Adaugă-l în tabelul <code>administratori</code>.
          </p>
          <form action={signOut}><button className="btn-ghost">Deconectare</button></form>
        </div>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-60 shrink-0 flex-col border-r border-slate-200 bg-white p-4">
        <p className="px-2 pb-6 text-lg font-bold text-primary">MARKO MED <span className="text-slate-500 font-medium">Admin</span></p>
        <nav className="flex-1 space-y-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
        <p className="truncate px-2 text-xs text-slate-500">{user?.email}</p>
        <form action={signOut} className="mt-2"><button className="btn-ghost w-full">Deconectare</button></form>
      </aside>
      <main className="min-w-0 flex-1 p-8">{children}</main>
    </div>
  );
}
