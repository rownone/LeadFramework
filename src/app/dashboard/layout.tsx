import Link from "next/link"
import { Inbox, LayoutDashboard, Settings } from "lucide-react"
import { Logo } from "@/components/logo"

const nav = [
  { href: "/dashboard", label: "Inbox", icon: Inbox },
  { href: "/verticals", label: "Verticals", icon: LayoutDashboard },
  { href: "/get-leads", label: "Capacity", icon: Settings },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-navy-deep text-paper">
      <aside className="hidden w-60 shrink-0 border-r border-white/10 bg-navy p-5 md:block">
        <Link href="/">
          <Logo inverted />
        </Link>
        <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-brass">Lead desk</p>
        <nav className="mt-3 grid gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-paper/75 hover:bg-white/5 hover:text-paper"
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 rounded-2xl border border-white/10 p-4 text-sm">
          <p className="text-paper/50">Today</p>
          <p className="mt-1 font-display text-3xl">18 exclusive</p>
          <p className="mt-1 text-paper/50">Avg score 88</p>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-8">
          <div>
            <p className="kicker">Buyer workspace</p>
            <p className="mt-1 text-sm text-paper/60">Hale & Reed · Exclusive home + legal</p>
          </div>
          <Link href="/" className="text-sm text-paper/60 hover:text-paper">
            Back to site
          </Link>
        </header>
        <div className="flex-1 px-5 py-6 md:px-8">{children}</div>
      </div>
    </div>
  )
}
