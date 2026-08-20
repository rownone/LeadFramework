import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  formatUsd,
  formatVolume,
  getVertical,
  leads,
  verticals,
} from "@/lib/data"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return verticals.map((vertical) => ({ slug: vertical.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const vertical = getVertical(slug)
  return {
    title: vertical?.name ?? "Vertical",
    description: vertical?.description,
  }
}

export default async function VerticalDetailPage({ params }: Props) {
  const { slug } = await params
  const vertical = getVertical(slug)
  if (!vertical) notFound()

  const sample = leads.find((lead) => lead.verticalSlug === slug)

  return (
    <div className="page grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <p className="kicker">{vertical.category}</p>
        <h1 className="mt-2 text-5xl sm:text-6xl">{vertical.name}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {vertical.longform}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Metric label="Exclusive" value={formatUsd(vertical.exclusivePrice)} />
          <Metric label="Shared" value={formatUsd(vertical.sharedPrice)} />
          <Metric label="Monthly volume" value={formatVolume(vertical.monthlyVolume)} />
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <List title="Intent signals" items={vertical.intentSignals} />
          <List title="Default filters" items={vertical.filters} />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button className="h-11 px-5" asChild>
            <Link href="/get-leads">
              Buy this vertical
              <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" className="h-11 px-5" asChild>
            <Link href="/pricing">Compare pricing</Link>
          </Button>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-3xl bg-navy p-6 text-paper">
          <p className="kicker">Service level</p>
          <p className="mt-3 font-display text-4xl">{vertical.sla}</p>
          <p className="mt-2 text-sm text-paper/65">
            Median exclusive delivery. {Math.round(vertical.exclusiveShare * 100)}% of
            this vertical is sold exclusive.
          </p>
          <p className="mt-6 text-sm text-paper/70">Avg score {vertical.avgScore}</p>
        </div>
        {sample ? (
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="kicker">Live sample</p>
            <p className="mt-3 font-mono text-xs text-brass">{sample.id}</p>
            <p className="mt-2 font-display text-3xl">
              {sample.firstName} {sample.lastName.charAt(0)}. · {sample.city}
            </p>
            <dl className="mt-5 grid gap-2">
              {sample.answers.map((answer) => (
                <div key={answer.label} className="flex justify-between gap-4 text-sm">
                  <dt className="text-muted-foreground">{answer.label}</dt>
                  <dd className="text-right font-medium">{answer.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </aside>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card px-4 py-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-3xl">{value}</p>
    </div>
  )
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-medium">{title}</p>
      <ul className="mt-3 grid gap-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-brass" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
