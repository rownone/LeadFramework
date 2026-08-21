import Link from "next/link"
import { ArrowRight, BadgeCheck, Clock3, ShieldCheck } from "lucide-react"
import { LiveDesk } from "@/components/live-desk"
import { VerticalCard } from "@/components/vertical-card"
import { Button } from "@/components/ui/button"
import { getBrand } from "@/lib/brand"
import { formatUsd, testimonials, trustMarks, verticals } from "@/lib/data"

export default async function HomePage() {
  const brand = await getBrand()
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(182,138,58,0.16),transparent_42%),linear-gradient(180deg,transparent,rgba(13,33,51,0.04))]" />
        <div className="page relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <p className="kicker">Lead marketplace</p>
            <h1 className="mt-3 max-w-xl text-5xl leading-[0.95] sm:text-7xl">
              Intent, verified.
              <span className="italic text-navy/80"> Leads, exclusive.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {brand.tagline} {brand.name} is the desk for buyers who will not share a
              high-intent call with four other shops.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="h-11 px-5" asChild>
                <Link href="/get-leads">
                  Request exclusive volume
                  <ArrowRight />
                </Link>
              </Button>
              <Button variant="outline" className="h-11 px-5" asChild>
                <Link href="/verticals">Browse verticals</Link>
              </Button>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
              <Stat value="90s" label="median delivery" />
              <Stat value="71%" label="exclusive mix" />
              <Stat value="8" label="live verticals" />
            </div>
          </div>
          <LiveDesk />
        </div>
      </section>

      <section className="border-y border-border bg-card/60">
        <div className="page flex flex-wrap items-center justify-between gap-4 py-4 text-sm text-muted-foreground">
          {trustMarks.map((mark) => (
            <span key={mark} className="inline-flex items-center gap-2">
              <BadgeCheck className="size-4 text-brass" />
              {mark}
            </span>
          ))}
        </div>
      </section>

      <section className="page py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker">Inventory</p>
            <h2 className="mt-2 max-w-xl text-4xl sm:text-5xl">
              Eight desks. One standard.
            </h2>
          </div>
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link href="/verticals">
              All verticals
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {verticals.map((vertical) => (
            <VerticalCard key={vertical.slug} vertical={vertical} />
          ))}
        </div>
      </section>

      <section className="bg-navy py-20 text-paper">
        <div className="page">
          <p className="kicker">How it works</p>
          <h2 className="mt-2 max-w-2xl text-4xl sm:text-5xl">
            A lead should arrive like a trade: timed, scored, and yours.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Filter at the form",
                copy: "Ownership, credit band, injury window, bill range — we kill junk before it is priced.",
              },
              {
                icon: BadgeCheck,
                title: "Certify consent",
                copy: "TCPA language, TrustedForm, and Jornaya ride with every record. No screenshot archaeology.",
              },
              {
                icon: Clock3,
                title: "Route exclusive",
                copy: "One buyer per exclusive ping. Shared inventory is labeled. Delivery median is under two minutes.",
              },
            ].map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="font-display text-3xl text-brass">0{index + 1}</p>
                <step.icon className="mt-6 size-5 text-brass" />
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <p className="kicker">Sample exclusive</p>
          <h2 className="mt-2 text-4xl sm:text-5xl">What your desk actually receives.</h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Not a name and a hope. A scored record with the answers your closer
            needs, plus the certificate that keeps counsel quiet.
          </p>
          <Button className="mt-8 h-11 px-5" asChild>
            <Link href="/dashboard">Open the lead desk</Link>
          </Button>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_20px_50px_rgba(13,33,51,0.06)]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-brass">ML-48291</p>
            <span className="rounded-full bg-navy px-2.5 py-1 text-[11px] font-medium text-paper">
              Exclusive · {formatUsd(42)}
            </span>
          </div>
          <p className="mt-4 font-display text-3xl">Elena V. · Austin, TX</p>
          <p className="text-sm text-muted-foreground">Home insurance · Score 94</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["Occupancy", "Owner-occupied"],
              ["Dwelling", "Single-family, 2014"],
              ["Coverage start", "14 days"],
              ["Current carrier", "State Farm"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-secondary/70 px-3 py-3">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="page pb-20">
        <p className="kicker">Buyers</p>
        <h2 className="mt-2 text-4xl">Desks that already switched.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="font-display text-2xl leading-snug">
                “{item.quote.replaceAll("{name}", brand.name)}”
              </p>
              <footer className="mt-6 text-sm">
                <p className="font-medium">{item.name}</p>
                <p className="text-muted-foreground">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="page mb-20 overflow-hidden rounded-3xl bg-navy px-8 py-12 text-paper sm:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="kicker">Start a desk</p>
            <h2 className="mt-2 max-w-xl text-4xl">Tell us the vertical. We cap the volume.</h2>
            <p className="mt-3 max-w-md text-paper/65">
              No contracts until you see a week of exclusive flow. Shared is available if you want to test.
            </p>
          </div>
          <Button className="h-11 bg-brass px-5 text-navy-deep hover:bg-brass/90" asChild>
            <Link href="/get-leads">Get exclusive leads</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
