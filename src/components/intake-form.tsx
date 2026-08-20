"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { verticals } from "@/lib/data"

export function IntakeForm() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8">
        <CheckCircle2 className="size-8 text-brass" />
        <h2 className="mt-4 font-display text-3xl">Desk request received.</h2>
        <p className="mt-2 text-muted-foreground">
          Routing will reply within one business day with volume, ZIPs, and a
          sample exclusive from your vertical.
        </p>
      </div>
    )
  }

  return (
    <form
      className="rounded-3xl border border-border bg-card p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <Input id="name" name="name" required placeholder="Jordan Hale" />
        </Field>
        <Field label="Work email" htmlFor="email">
          <Input id="email" name="email" type="email" required placeholder="jordan@agency.com" />
        </Field>
        <Field label="Company" htmlFor="company">
          <Input id="company" name="company" required placeholder="Hale & Reed" />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <Input id="phone" name="phone" required placeholder="(312) 555-0100" />
        </Field>
        <Field label="Vertical" htmlFor="vertical">
          <select
            id="vertical"
            name="vertical"
            required
            className="h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">Select a desk</option>
            {verticals.map((vertical) => (
              <option key={vertical.slug} value={vertical.slug}>
                {vertical.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Monthly volume" htmlFor="volume">
          <Input id="volume" name="volume" required placeholder="150 exclusive / month" />
        </Field>
      </div>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">Inventory</legend>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="inline-flex items-center gap-2">
            <input type="radio" name="tier" value="exclusive" defaultChecked className="accent-navy" />
            Exclusive
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="radio" name="tier" value="shared" className="accent-navy" />
            Shared test
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="radio" name="tier" value="desk" className="accent-navy" />
            Desk+ custom
          </label>
        </div>
      </fieldset>
      <Field label="Markets / notes" htmlFor="notes" className="mt-5">
        <Textarea
          id="notes"
          name="notes"
          placeholder="Texas + Arizona, owner-occupied only, weekday 8–6 CT."
          rows={4}
        />
      </Field>
      <Button type="submit" className="mt-6 h-11 px-5">
        Request exclusive volume
      </Button>
    </form>
  )
}

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor} className="mb-2">
        {label}
      </Label>
      {children}
    </div>
  )
}
