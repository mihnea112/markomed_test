"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/admin/supabase-client";
import { STAGES, fmtDate } from "@/lib/admin/leads";
import type { Lead, StareLead } from "@/lib/admin/types";

export default function LeadBoard({ initial }: { initial: Lead[] }) {
  const router = useRouter();
  const [leads, setLeads] = useState(initial);
  const [error, setError] = useState("");

  async function move(id: string, status: StareLead) {
    const prev = leads;
    if (prev.find((l) => l.id === id)?.stare === status) return;
    setLeads(prev.map((l) => (l.id === id ? { ...l, stare: status } : l)));
    const { error } = await createClient().from("leaduri").update({ stare: status }).eq("id", id);
    if (error) { setLeads(prev); setError(error.message); } else router.refresh();
  }

  return (
    <>
      {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((s) => {
          const items = leads.filter((l) => l.stare === s.key);
          return (
            <section
              key={s.key}
              aria-label={s.label}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => move(e.dataTransfer.getData("text/plain"), s.key)}
              className="w-72 shrink-0 rounded-xl bg-slate-100 p-3"
            >
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} /> {s.label}
                <span className="ml-auto rounded-full bg-white px-2 text-xs tabular-nums">{items.length}</span>
              </h2>
              <ul className="min-h-16 space-y-2">
                {items.map((l) => (
                  <li
                    key={l.id}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("text/plain", l.id)}
                    className="rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-sm"
                  >
                    <Link href={`/admin/leads/${l.id}`} className="font-semibold text-primary hover:underline">{l.nume}</Link>
                    <p className="truncate text-slate-600">{l.email}</p>
                    {l.nume_produs && <p className="mt-1 truncate text-xs font-medium text-slate-700">{l.nume_produs}</p>}
                    <p className="mt-1 line-clamp-2 text-slate-600">{l.mesaj}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <time className="text-xs text-slate-500">{fmtDate(l.creat_la)}</time>
                      <select
                        aria-label={`Etapă pentru ${l.nume}`}
                        value={l.stare}
                        onChange={(e) => move(l.id, e.target.value as StareLead)}
                        className="rounded border-slate-300 bg-white py-1 text-xs"
                      >
                        {STAGES.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
                      </select>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
