import type { Metadata } from "next"
import { VerticalCard } from "@/components/vertical-card"
import { verticals } from "@/lib/data"

export const metadata: Metadata = {
  title: "Lead verticals",
  description: "Exclusive and shared inventory across insurance, legal, lending, and home services.",
}

export default function VerticalsPage() {
  return (
    <div className="page py-16">
      <p className="kicker">Inventory</p>
      <h1 className="mt-2 max-w-3xl text-5xl sm:text-6xl">
        Choose a desk. We already filtered the junk.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Every vertical is priced exclusive-first. Shared exists for tests. Delivery
        SLA and intent filters are published before you spend a dollar.
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {verticals.map((vertical) => (
          <VerticalCard key={vertical.slug} vertical={vertical} />
        ))}
      </div>
    </div>
  )
}
