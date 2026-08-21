import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getBrand } from "@/lib/brand"

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand()
  return {
    title: "About",
    description: `How ${brand.name} sources, scores, and delivers exclusive leads.`,
  }
}

export default async function AboutPage() {
  const brand = await getBrand()

  return (
    <div className="page max-w-3xl py-16">
      <p className="kicker">About</p>
      <h1 className="mt-2 text-5xl sm:text-6xl">A lead house, not a list shop.</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        {brand.name} is a framework for professional lead desks. We publish filters,
        sell exclusive-first, and attach consent certificates to every record.
        If a ping cannot be verified, it does not hit your bill.
      </p>

      <section id="method" className="mt-14 scroll-mt-24">
        <h2 className="text-3xl">Methodology</h2>
        <div className="mt-5 grid gap-4">
          {[
            [
              "Source",
              "Owned compare forms, publisher partners, and age-in campaigns. No scraped directories.",
            ],
            [
              "Verify",
              "Mobile, ZIP, and ownership checks run before the lead is priced. Failed checks are discarded.",
            ],
            [
              "Score",
              "Intent answers, recency, and contact quality land as a 0–100 score your desk can sort on.",
            ],
            [
              "Route",
              "Exclusive buyers get the ping alone. Shared is capped at three and labeled in the desk.",
            ],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-medium">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="compliance" className="mt-14 scroll-mt-24">
        <h2 className="text-3xl">Compliance</h2>
        <p className="mt-4 text-muted-foreground">
          TCPA consent language is versioned. TrustedForm certificates and Jornaya
          LeadiDs are stored with the record. DNC suppression is applied before
          routing. We will not sell a lead we cannot document.
        </p>
      </section>

      <div className="mt-12 rounded-3xl bg-navy p-8 text-paper">
        <h2 className="text-3xl">Want this desk on your domain?</h2>
        <p className="mt-2 text-paper/65">
          Lead Framework is built as a Next.js template — swap verticals, rates,
          and brand, keep the desk.
        </p>
        <Button className="mt-6 h-11 bg-brass px-5 text-navy-deep hover:bg-brass/90" asChild>
          <Link href="/get-leads">Talk to routing</Link>
        </Button>
      </div>
    </div>
  )
}
