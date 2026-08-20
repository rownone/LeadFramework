import { cn } from "@/lib/utils"

export function LeadScore({
  score,
  inverted = false,
}: {
  score: number
  inverted?: boolean
}) {
  const tone =
    score >= 90 ? "text-emerald-600" : score >= 80 ? "text-brass" : "text-muted-foreground"

  return (
    <div
      className={cn(
        "grid size-16 place-items-center rounded-2xl border",
        inverted ? "border-white/10 bg-white/5" : "border-border bg-card",
      )}
    >
      <div className="text-center">
        <p className={cn("font-mono text-lg font-semibold leading-none", inverted ? "text-paper" : tone)}>
          {score}
        </p>
        <p className={cn("mt-1 text-[9px] uppercase tracking-[0.14em]", inverted ? "text-paper/45" : "text-muted-foreground")}>
          Score
        </p>
      </div>
    </div>
  )
}
