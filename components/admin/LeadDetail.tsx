"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/admin/supabase-client";
import { STAGES, fmtDate, stageLabel } from "@/lib/admin/leads";
import type { ActivitateLead, Lead, StareLead } from "@/lib/admin/types";

export default function LeadDetail({ lead, activities }: { lead: Lead; activities: ActivitateLead[] }) {
  const router = useRouter();
  const supabase = createClient();
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  async function setStatus(status: StareLead) {
    const { error } = await supabase.from("leaduri").update({ stare: status }).eq("id", lead.id);
    if (error) return setError(error.message);
    router.refresh();
  }

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase.from("activitati_lead").insert({
      lead_id: lead.id, tip: "nota", continut: note.trim(), autor_id: user?.id, autor_email: user?.email,
    });
    if (error) return setError(error.message);
    setNote("");
    router.refresh();
  }

  async function remove() {
    if (!confirm("Ștergi definitiv acest lead?")) return;
    const { error } = await supabase.from("leaduri").delete().eq("id", lead.id);
    if (error) return setError(error.message);
    router.push("/admin/leads");
    router.refresh();
  }

  return (
    <div className="grid max-w-5xl gap-6 lg:grid-cols-5">
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">{lead.nume}</h1>
            <a href={`mailto:${lead.email}`} className="text-sm text-primary hover:underline">{lead.email}</a>
          </div>
          <label className="text-sm font-medium">Etapă
            <select value={lead.stare} onChange={(e) => setStatus(e.target.value as StareLead)} className="field mt-1">
              {STAGES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </label>
        </div>
        {lead.nume_produs && <p className="text-sm"><span className="text-slate-600">Produs: </span><strong>{lead.nume_produs}</strong></p>}
        <p className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">{lead.mesaj}</p>
        <p className="text-xs text-slate-500">Primit {fmtDate(lead.creat_la)}</p>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button onClick={remove} className="text-sm font-semibold text-red-700 hover:underline">Șterge lead-ul</button>
      </section>

      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
        <h2 className="font-semibold">Istoric</h2>
        <form onSubmit={addNote} className="space-y-2">
          <textarea value={note} onChange={(e) => setNote(e.target.value)} required rows={3} placeholder="Notă internă…" aria-label="Notă internă" className="field" />
          <button className="btn">Adaugă notă</button>
        </form>
        <ol className="space-y-3">
          {activities.map((a) => (
            <li key={a.id} className="border-l-2 border-slate-200 pl-3 text-sm">
              {a.tip === "nota" ? <p className="whitespace-pre-wrap">{a.continut}</p>
                : <p className="font-medium">{stageLabel(a.din_stare)} → {stageLabel(a.in_stare)}</p>}
              <p className="text-xs text-slate-500">{fmtDate(a.creat_la)}{a.autor_email && ` · ${a.autor_email}`}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
