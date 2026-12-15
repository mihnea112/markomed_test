import Link from "next/link";
import { notFound } from "next/navigation";
import LeadDetail from "@/components/admin/LeadDetail";
import { createClient } from "@/lib/admin/supabase-server";
import type { ActivitateLead, Lead } from "@/lib/admin/types";

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: lead }, { data: acts }] = await Promise.all([
    supabase.from("leaduri").select("*").eq("id", id).maybeSingle(),
    supabase.from("activitati_lead").select("*").eq("lead_id", id).order("creat_la", { ascending: false }),
  ]);
  if (!lead) notFound();
  return (
    <div className="space-y-4">
      <Link href="/admin/leads" className="text-sm font-semibold text-primary hover:underline">← Toate lead-urile</Link>
      <LeadDetail lead={lead as Lead} activities={(acts ?? []) as ActivitateLead[]} />
    </div>
  );
}
