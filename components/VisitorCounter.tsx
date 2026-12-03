import { headers } from "next/headers";
import { getSupabase } from "@/lib/supabase";
import { NEW_VISITOR_HEADER } from "@/middleware";
import { VisitorCounterBadge } from "@/components/VisitorCounterBadge";

async function getVisitorCount(isNew: boolean) {
  const supabase = getSupabase();
  if (!supabase) return null;

  // Insert before counting so a new visitor's total includes themselves.
  if (isNew) {
    await supabase.from("portfolio_hits").insert({ hit_id: crypto.randomUUID() });
  }

  const { count, error } = await supabase
    .from("portfolio_hits")
    .select("*", { count: "exact", head: true });

  return error ? null : count;
}

export async function VisitorCounter() {
  const isNew = (await headers()).get(NEW_VISITOR_HEADER) === "1";
  const total = await getVisitorCount(isNew);
  if (total === null) return null;

  return <VisitorCounterBadge total={total} isNew={isNew} />;
}
