import type { Metadata } from "next"
import { IntakeForm } from "@/components/intake-form"
import { getBrand } from "@/lib/brand"

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand()
  return {
    title: "Get exclusive leads",
    description: `Request exclusive or shared volume from the ${brand.name} desk.`,
  }
}

export default function GetLeadsPage() {
  return (
    <div className="page grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="kicker">Start buying</p>
        <h1 className="mt-2 text-5xl sm:text-6xl">Tell routing what you can close.</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          We cap exclusive volume so your closers are not drowning. Shared is
          available if you want a cheap look at a new ZIP.
        </p>
        <ul className="mt-8 grid gap-3 text-sm text-muted-foreground">
          <li>Reply in one business day with a sample exclusive.</li>
          <li>No platform fee for the first 30 days.</li>
          <li>Rejected pings are not billed.</li>
        </ul>
      </div>
      <IntakeForm />
    </div>
  )
}
