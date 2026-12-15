import LeadBoard from "@/components/admin/LeadBoard";
import { createClient } from "@/lib/admin/supabase-server";
import type { Lead } from "@/lib/admin/types";

export default async function LeadsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("leaduri").select("*").order("creat_la", { ascending: false });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Lead-uri</h1>
        <p className="text-sm text-slate-600">Cereri de ofertă. Trage cardurile între coloane sau schimbă etapa din listă.</p>
      </div>
      <LeadBoard initial={(data ?? []) as Lead[]} />
    </div>
  );
}
