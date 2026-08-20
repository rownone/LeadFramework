import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { LeadScore } from "@/components/lead-score"
import { Button } from "@/components/ui/button"
import { getLead, leadName, leads, verticalName } from "@/lib/data"

type Props = {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return leads.map((lead) => ({ id: lead.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const lead = getLead(id)
  return { title: lead ? leadName(lead) : "Lead" }
}

export default async function LeadDetailPage({ params }: Props) {
  const { id } = await params
  const lead = getLead(id)
  if (!lead) notFound()

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/dashboard" className="text-sm text-paper/50 hover:text-paper">
        ← Inbox
      </Link>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-brass">{lead.id}</p>
          <h1 className="mt-1 font-display text-4xl">{leadName(lead)}</h1>
          <p className="mt-2 text-paper/60">
            {verticalName(lead.verticalSlug)} · {lead.city}, {lead.state} {lead.zip}
          </p>
        </div>
        <LeadScore score={lead.score} inverted />
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Panel label="Email" value={lead.email} />
        <Panel label="Phone" value={lead.phone} />
        <Panel label="Source" value={lead.source} />
        <Panel label="Inventory" value={lead.exclusive ? "Exclusive" : "Shared"} />
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-navy p-5">
        <p className="text-xs uppercase tracking-[0.14em] text-brass">Intent answers</p>
        <dl className="mt-4 grid gap-3">
          {lead.answers.map((answer) => (
            <div key={answer.label} className="flex justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
              <dt className="text-sm text-paper/50">{answer.label}</dt>
              <dd className="text-sm font-medium">{answer.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button className="h-10 bg-brass px-4 text-navy-deep hover:bg-brass/90">
          Claim exclusive
        </Button>
        <Button variant="outline" className="h-10 border-white/15 bg-transparent text-paper hover:bg-white/5">
          Open certificate
        </Button>
      </div>
    </div>
  )
}

function Panel({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-navy px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.12em] text-paper/40">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  )
}
