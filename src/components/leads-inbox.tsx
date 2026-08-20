"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  leadName,
  leads,
  type LeadStatus,
  verticalName,
} from "@/lib/data"

const statuses: Array<LeadStatus | "all"> = [
  "all",
  "new",
  "claimed",
  "contacted",
  "qualified",
  "lost",
]

const statusTone: Record<LeadStatus, string> = {
  new: "bg-emerald-400/15 text-emerald-300 border-emerald-400/20",
  claimed: "bg-brass/15 text-brass border-brass/25",
  contacted: "bg-sky-400/15 text-sky-200 border-sky-400/20",
  qualified: "bg-paper/10 text-paper border-white/15",
  lost: "bg-white/5 text-paper/45 border-white/10",
}

export function LeadsInbox() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<(typeof statuses)[number]>("all")

  const rows = useMemo(() => {
    return leads.filter((lead) => {
      const haystack = `${leadName(lead)} ${lead.city} ${lead.id} ${verticalName(lead.verticalSlug)}`.toLowerCase()
      const matchesQuery = haystack.includes(query.toLowerCase())
      const matchesStatus = status === "all" || lead.status === status
      return matchesQuery && matchesStatus
    })
  }, [query, status])

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, city, or ID"
          className="h-10 max-w-sm border-white/10 bg-navy text-paper placeholder:text-paper/40"
        />
        <div className="flex flex-wrap gap-1.5">
          {statuses.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setStatus(item)}
              className={`rounded-full border px-3 py-1 text-xs capitalize ${
                status === item
                  ? "border-brass/40 bg-brass/15 text-brass"
                  : "border-white/10 text-paper/60 hover:text-paper"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-navy text-left text-xs uppercase tracking-[0.12em] text-paper/45">
            <tr>
              <th className="px-4 py-3 font-medium">Lead</th>
              <th className="px-4 py-3 font-medium">Vertical</th>
              <th className="px-4 py-3 font-medium">Score</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((lead) => (
              <tr key={lead.id} className="border-t border-white/10 bg-navy/40 hover:bg-navy">
                <td className="px-4 py-3.5">
                  <Link href={`/dashboard/leads/${lead.id}`} className="block">
                    <p className="font-medium">{leadName(lead)}</p>
                    <p className="text-xs text-paper/45">
                      {lead.id} · {lead.city}, {lead.state}
                    </p>
                  </Link>
                </td>
                <td className="px-4 py-3.5 text-paper/75">{verticalName(lead.verticalSlug)}</td>
                <td className="px-4 py-3.5 font-mono">{lead.score}</td>
                <td className="px-4 py-3.5">{lead.exclusive ? "Exclusive" : "Shared"}</td>
                <td className="px-4 py-3.5">
                  <Badge className={statusTone[lead.status]} variant="outline">
                    {lead.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
