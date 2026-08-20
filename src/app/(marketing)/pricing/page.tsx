import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatUsd, verticals } from "@/lib/data"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Exclusive and shared lead pricing by vertical. No platform fee on the first 30 days.",
}

const plans = [
  {
    name: "Shared",
    price: "From $11",
    copy: "Same form, sold to up to three buyers. Use it to test a new metro.",
    points: ["Up to 3 buyers", "Standard SLA", "TrustedForm included", "Pause anytime"],
  },
  {
    name: "Exclusive",
    price: "From $28",
    copy: "One buyer. Capped volume. This is the desk most agencies stay on.",
    points: ["One buyer only", "Priority routing", "Score + filters published", "Volume caps by ZIP"],
    featured: true,
  },
  {
    name: "Desk+",
    price: "Custom",
    copy: "Dedicated intake, custom questions, and a private ping post.",
    points: ["Custom questions", "Private post URL", "QA reviewer", "Weekly performance desk"],
  },
]

export default function PricingPage() {
  return (
    <div className="page py-16">
      <p className="kicker">Pricing</p>
      <h1 className="mt-2 max-w-3xl text-5xl sm:text-6xl">
        Pay for the ping. Not a seat.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        No monthly platform fee for the first 30 days. After that, exclusive buyers
        stay on a usage bill. Shared is labeled so you never confuse the two.
      </p>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={
              plan.featured
                ? "rounded-3xl bg-navy p-7 text-paper"
                : "rounded-3xl border border-border bg-card p-7"
            }
          >
            <p className="kicker">{plan.name}</p>
            <p className="mt-3 font-display text-4xl">{plan.price}</p>
            <p className={`mt-3 text-sm ${plan.featured ? "text-paper/65" : "text-muted-foreground"}`}>
              {plan.copy}
            </p>
            <ul className="mt-6 grid gap-2">
              {plan.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm">
                  <Check className={`size-4 ${plan.featured ? "text-brass" : "text-navy"}`} />
                  {point}
                </li>
              ))}
            </ul>
            <Button
              className={`mt-8 h-11 w-full ${plan.featured ? "bg-brass text-navy-deep hover:bg-brass/90" : ""}`}
              variant={plan.featured ? "default" : "outline"}
              asChild
            >
              <Link href="/get-leads">Start with {plan.name}</Link>
            </Button>
          </article>
        ))}
      </div>

      <div className="mt-16 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="border-b border-border px-6 py-5">
          <h2 className="text-3xl">Published rates</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Per accepted lead. Rejected pings are not billed.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-medium">Vertical</th>
                <th className="px-6 py-3 font-medium">Exclusive</th>
                <th className="px-6 py-3 font-medium">Shared</th>
                <th className="px-6 py-3 font-medium">SLA</th>
              </tr>
            </thead>
            <tbody>
              {verticals.map((vertical) => (
                <tr key={vertical.slug} className="border-t border-border">
                  <td className="px-6 py-3.5 font-medium">{vertical.name}</td>
                  <td className="px-6 py-3.5">{formatUsd(vertical.exclusivePrice)}</td>
                  <td className="px-6 py-3.5">{formatUsd(vertical.sharedPrice)}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{vertical.sla}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
