import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="page flex flex-1 flex-col items-start justify-center py-24">
        <p className="kicker">404</p>
        <h1 className="mt-2 text-5xl">That lead is not on this desk.</h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          The page is gone, or the record was never routed here.
        </p>
        <Button className="mt-8 h-11 px-5" asChild>
          <Link href="/">Return home</Link>
        </Button>
      </main>
      <SiteFooter />
    </>
  )
}
