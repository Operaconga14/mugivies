import { getCurrentUser } from "@/lib/auth"
import { getGigs, type GigFilters } from "@/lib/data/gigs"
import { PageHeader } from "@/components/app/page-header"
import { GigCard } from "@/components/gigs/gig-card"
import { GigFilters as GigFiltersBar } from "@/components/gigs/gig-filters"
import { CreateGigDialog } from "@/components/gigs/create-gig-dialog"
import { Music2 } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function GigsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; genre?: string; city?: string; upcoming?: string }>
}) {
  const user = await getCurrentUser()
  const sp = await searchParams

  const filters: GigFilters = {
    q: sp.q,
    genre: sp.genre,
    city: sp.city,
    upcoming: sp.upcoming === "1",
  }

  const gigs = await getGigs(user?.id ?? null, filters)

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6">
      <PageHeader
        title="Gigs"
        description="Discover shows, bookings, and stage opportunities worldwide."
        action={<CreateGigDialog />}
      />

      <div className="mt-6">
        <GigFiltersBar />
      </div>

      {gigs.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
          <Music2 className="size-10 text-muted-foreground" />
          <p className="font-heading text-lg">No gigs match your search</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Try clearing filters, or be the first to post a gig for the community.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gigs.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))}
        </div>
      )}
    </div>
  )
}
