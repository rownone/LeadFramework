"use client"

import { useEffect, useState } from "react"
import { leads, verticalName } from "@/lib/data"
import { LeadScore } from "@/components/lead-score"

const feed = leads.filter((lead) => lead.exclusive).slice(0, 5)

export function LiveDesk() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % feed.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [])

  const lead = feed[active]

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-deep text-paper shadow-[0_30px_80px_rgba(8,21,31,0.35)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <div>
          <p className="kicker">Live desk</p>
          <p className="mt-1 text-sm text-paper/70">Exclusive inbound · last 11 minutes</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          Accepting
        </span>
      </div>
      <div className="grid gap-px bg-white/5 sm:grid-cols-5">
        {feed.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className={`px-3 py-3 text-left transition ${
              index === active ? "bg-navy" : "bg-navy-deep/80 hover:bg-navy"
            }`}
          >
            <p className="font-mono text-[10px] text-brass">{item.id}</p>
            <p className="mt-1 truncate text-sm">{item.city}</p>
          </button>
        ))}
      </div>
      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-3xl tracking-tight">
              {lead.firstName} {lead.lastName.charAt(0)}.
            </p>
            <p className="mt-1 text-sm text-paper/65">
              {verticalName(lead.verticalSlug)} · {lead.city}, {lead.state}
            </p>
          </div>
          <LeadScore score={lead.score} inverted />
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          {lead.answers.slice(0, 4).map((answer) => (
            <div key={answer.label} className="rounded-xl bg-white/5 px-3 py-2.5">
              <dt className="text-[11px] uppercase tracking-[0.12em] text-paper/45">
                {answer.label}
              </dt>
              <dd className="mt-1">{answer.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-paper/50">
          <span>TrustedForm · Jornaya attached</span>
          <span>{lead.exclusive ? "Exclusive" : "Shared"} · {lead.source}</span>
        </div>
      </div>
    </div>
  )
}
