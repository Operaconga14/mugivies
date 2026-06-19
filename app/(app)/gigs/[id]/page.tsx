import { notFound } from "next/navigation"
import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { getGig } from "@/lib/data/gigs"
import { UserAvatar } from "@/components/shared/user-avatar"
import { RsvpButton } from "@/components/gigs/rsvp-button"
import { Badge } from "@/components/ui/badge"
import { formatDateTime, formatPayRange } from "@/lib/format"
import { MapPin, Calendar, Users, Music2, ArrowLeft } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function GigDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await getCurrentUser()
  const gig = await getGig(id, user?.id ?? null)
  if (!gig) notFound()

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <Link
        href="/gigs"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to gigs
      </Link>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {gig.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={gig.image_url || "/placeholder.svg"}
            alt={gig.title}
            className="h-56 w-full object-cover sm:h-72"
          />
        ) : (
          <div className="flex h-40 items-center justify-center bg-secondary">
            <Music2 className="size-10 text-muted-foreground" />
          </div>
        )}

        <div className="flex flex-col gap-5 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-primary/15 text-primary">{gig.genre}</Badge>
            {(gig.rsvp_count ?? 0) > 0 && (
              <span className="text-sm text-muted-foreground">
                {gig.rsvp_count} attending
              </span>
            )}
          </div>

          <h1 className="font-heading text-2xl font-bold text-balance sm:text-3xl">
            {gig.title}
          </h1>

          <div className="grid gap-3 sm:grid-cols-2">
            <Detail icon={<Calendar className="size-4" />} label={formatDateTime(gig.event_date)} />
            <Detail
              icon={<MapPin className="size-4" />}
              label={[gig.venue_name, gig.city, gig.country].filter(Boolean).join(", ")}
            />
            <Detail
              icon={<Users className="size-4" />}
              label={gig.capacity ? `Capacity ${gig.capacity}` : "Capacity TBA"}
            />
            <Detail
              icon={<Music2 className="size-4" />}
              label={formatPayRange(gig.payment_min, gig.payment_max, gig.currency) ?? "Pay TBD"}
            />
          </div>

          {gig.description && (
            <p className="leading-relaxed text-pretty text-muted-foreground">
              {gig.description}
            </p>
          )}

          <div className="flex items-center justify-between border-t border-border pt-5">
            <Link
              href={`/u/${gig.host_username ?? ""}`}
              className="flex items-center gap-3 transition-opacity hover:opacity-80"
            >
              <UserAvatar name={gig.host_name ?? "Host"} src={gig.host_avatar} className="size-10" />
              <div>
                <p className="text-sm font-medium">{gig.host_name}</p>
                <p className="text-xs text-muted-foreground">Host</p>
              </div>
            </Link>
          </div>

          {user && <RsvpButton gigId={gig.id} status={gig.viewer_rsvp ?? null} />}
        </div>
      </div>
    </div>
  )
}

function Detail({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-primary">{icon}</span>
      <span>{label}</span>
    </div>
  )
}
