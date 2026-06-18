import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({
  href = "/",
  className,
  showWordmark = true,
}: {
  href?: string
  className?: string
  showWordmark?: boolean
}) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2 font-heading", className)}
      aria-label="MuGivies home"
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground glow-primary">
        {/* Equalizer mark */}
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <rect x="2" y="7" width="2.5" height="9" rx="1.25" fill="currentColor" />
          <rect x="6" y="2" width="2.5" height="14" rx="1.25" fill="currentColor" />
          <rect x="10" y="5" width="2.5" height="11" rx="1.25" fill="currentColor" />
          <rect x="14" y="9" width="2.5" height="7" rx="1.25" fill="currentColor" />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-lg font-bold tracking-tight">
          Mu<span className="text-primary">Givies</span>
        </span>
      )}
    </Link>
  )
}
