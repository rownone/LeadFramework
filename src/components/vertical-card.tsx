import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { formatUsd, formatVolume, type Vertical } from "@/lib/data"

export function VerticalCard({ vertical }: { vertical: Vertical }) {
  return (
    <Link
      href={`/verticals/${vertical.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-[0_18px_40px_rgba(13,33,51,0.08)]"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="kicker">{vertical.category}</p>
        <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-navy" />
      </div>
      <h3 className="mt-3 font-display text-2xl tracking-tight">{vertical.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {vertical.description}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
        <div>
          <p className="text-muted-foreground">Exclusive</p>
          <p className="font-medium">{formatUsd(vertical.exclusivePrice)}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Monthly volume</p>
          <p className="font-medium">{formatVolume(vertical.monthlyVolume)}</p>
        </div>
      </div>
    </Link>
  )
}
