import Link from "next/link"
import { CalendarDays, MapPin, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatDate, formatPayRange } from "@/lib/format"
import type { Gig } from "@/lib/types"

export function GigCard({ gig }: { gig: Gig }) {
  const pay = formatPayRange(gig.payment_min, gig.payment_max, gig.currency)

  return (
    <Link
      href={`/gigs/${gig.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        {gig.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={gig.image_url || "/placeholder.svg"}
            alt={gig.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="ambient-grid flex h-full items-center justify-center">
            <span className="font-heading text-2xl font-bold text-muted-foreground/40">
              {gig.genre}
            </span>
          </div>
        )}
        <Badge className="absolute left-3 top-3 bg-background/80 text-foreground backdrop-blur">
          {gig.genre}
        </Badge>
        {gig.status !== "open" && (
          <Badge variant="outline" className="absolute right-3 top-3 bg-background/80 capitalize backdrop-blur">
            {gig.status}
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 font-heading text-lg font-semibold">{gig.title}</h3>
        <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-4 shrink-0 text-primary" />
            {formatDate(gig.event_date)}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4 shrink-0 text-primary" />
            <span className="line-clamp-1">
              {gig.venue_name ? `${gig.venue_name}, ` : ""}
              {gig.city}, {gig.country}
            </span>
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          {pay ? (
            <span className="font-medium text-primary">{pay}</span>
          ) : (
            <span className="text-sm text-muted-foreground">Pay TBD</span>
          )}
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Users className="size-4" />
            {gig.rsvp_count ?? 0}
          </span>
        </div>
      </div>
    </Link>
  )
}
