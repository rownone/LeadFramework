"use client"

import Link from "next/link"
import { useBrand } from "@/components/brand-provider"
import { Logo } from "@/components/logo"

const columns = [
  {
    title: "Product",
    links: [
      { href: "/verticals", label: "Lead verticals" },
      { href: "/pricing", label: "Pricing" },
      { href: "/dashboard", label: "Lead desk" },
      { href: "/get-leads", label: "Start buying" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/about#compliance", label: "Compliance" },
      { href: "/about#method", label: "Methodology" },
    ],
  },
  {
    title: "Desk",
    links: [
      { href: "/dashboard", label: "Inbox" },
      { href: "/verticals/home-insurance", label: "Home insurance" },
      { href: "/verticals/personal-injury", label: "Personal injury" },
    ],
  },
]

export function SiteFooter() {
  const brand = useBrand()

  return (
    <footer className="mt-auto border-t border-border bg-navy text-paper">
      <div className="page grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed text-paper/65">
            {brand.tagline}
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="kicker">{column.title}</p>
            <ul className="mt-4 grid gap-2 text-sm text-paper/75">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="page flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-5 text-xs text-paper/50">
        <p>© {new Date().getFullYear()} {brand.legal}. All rights reserved.</p>
        <p>{brand.product} template</p>
      </div>
    </footer>
  )
}
