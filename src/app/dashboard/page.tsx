import type { Metadata } from "next"
import { LeadsInbox } from "@/components/leads-inbox"
import { leads } from "@/lib/data"

export const metadata: Metadata = {
  title: "Lead desk",
}

export default function DashboardPage() {
  const exclusive = leads.filter((lead) => lead.exclusive).length
  const fresh = leads.filter((lead) => lead.status === "new").length
  const avg = Math.round(leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length)

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Kpi label="New" value={String(fresh)} hint="Unclaimed this session" />
        <Kpi label="Exclusive mix" value={`${Math.round((exclusive / leads.length) * 100)}%`} hint={`${exclusive} of ${leads.length} records`} />
        <Kpi label="Average score" value={String(avg)} hint="Intent + contact quality" />
      </div>
      <div className="mt-8">
        <h1 className="font-display text-3xl">Inbox</h1>
        <p className="mt-1 text-sm text-paper/55">
          Exclusive pings land here with certificates attached. Shared is labeled.
        </p>
      </div>
      <div className="mt-6">
        <LeadsInbox />
      </div>
    </div>
  )
}

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-navy p-5">
      <p className="text-xs uppercase tracking-[0.14em] text-brass">{label}</p>
      <p className="mt-2 font-display text-4xl">{value}</p>
      <p className="mt-1 text-xs text-paper/45">{hint}</p>
    </div>
  )
}
