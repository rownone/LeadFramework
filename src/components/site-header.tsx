"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useBrand } from "@/components/brand-provider"
import { cn } from "@/lib/utils"

const links = [
  { href: "/verticals", label: "Verticals" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { name } = useBrand()

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/85 backdrop-blur-md">
      <div className="page flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${name} home`}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                pathname.startsWith(link.href) && "text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Lead desk</Link>
          </Button>
          <Button className="h-9 px-4" asChild>
            <Link href="/get-leads">Get exclusive leads</Link>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <nav className="grid gap-1 px-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-2 text-sm font-medium hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                className="rounded-lg px-2 py-2 text-sm font-medium hover:bg-muted"
              >
                Lead desk
              </Link>
              <Button className="mt-2 h-10" asChild>
                <Link href="/get-leads">Get exclusive leads</Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
