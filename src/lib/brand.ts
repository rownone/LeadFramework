import { headers } from "next/headers"
import { brand as brandCopy } from "@/lib/data"

export type Brand = {
  name: string
  legal: string
  product: string
  tagline: string
}

export function brandNameFromHost(host: string | null | undefined) {
  const hostname = host?.split(",")[0]?.trim().split(":")[0]?.toLowerCase()
  if (!hostname) return "localhost"
  return hostname.replace(/^www\./, "")
}

export async function getBrand(): Promise<Brand> {
  const requestHeaders = await headers()
  const name = brandNameFromHost(
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host"),
  )

  return {
    name,
    legal: name,
    product: brandCopy.product,
    tagline: brandCopy.tagline,
  }
}
