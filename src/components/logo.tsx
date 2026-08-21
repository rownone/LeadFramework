"use client"

import { useBrand } from "@/components/brand-provider"
import { cn } from "@/lib/utils"

export function Logo({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  const { name } = useBrand()

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative grid size-7 place-items-center rounded-md border",
          inverted
            ? "border-brass/40 bg-navy-deep text-brass"
            : "border-navy/15 bg-navy text-brass",
        )}
        aria-hidden
      >
        <svg viewBox="0 0 20 20" className="size-4">
          <path
            d="M10 2.5c-4 3.4-6 6.4-6 9.2A6 6 0 0 0 10 17.5a6 6 0 0 0 6-5.8c0-2.8-2-5.8-6-9.2Z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M10 5v10M6.2 9.4h7.6"
            stroke={inverted ? "#0d2133" : "#f3efe4"}
            strokeWidth="1.2"
          />
        </svg>
      </span>
      <span
        className={cn(
          "font-display text-[1.35rem] leading-none tracking-tight",
          inverted ? "text-paper" : "text-navy",
        )}
      >
        {name}
      </span>
    </span>
  )
}
