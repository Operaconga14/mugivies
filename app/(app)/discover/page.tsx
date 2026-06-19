import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { search, getTrendingGenres } from "@/lib/data/discovery"
import { PageHeader } from "@/components/app/page-header"
import { SearchBar } from "@/components/discover/search-bar"
import { UserAvatar } from "@/components/shared/user-avatar"
import { ProfileTypeBadge } from "@/components/shared/profile-type-badge"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/format"
import { MapPin, Calendar, Briefcase, TrendingUp } from "lucide-react"
import type { ProfileType } from "@/lib/types"

export const dynamic = "force-dynamic"

export default async function DiscoverPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams
  const user = await getCurrentUser()
  const query = q?.trim() ?? ""

  const [results, trending] = await Promise.all([
    query ? search(query, user?.id ?? null) : Promise.resolve(null),
    getTrendingGenres(),
  ])

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-8">
      <PageHeader title="Discover" description="Find your next collaborator, gig, or opportunity" />

      <div className="mt-4">
        <SearchBar />
      </div>

      {!results && (
        <section className="mt-8">
          <h2 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <TrendingUp className="size-4 text-primary" />
            Trending genres
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {trending.map((t) => (
              <Link key={t.genre} href={`/gigs?genre=${encodeURIComponent(t.genre)}`}>
                <Badge variant="secondary" className="cursor-pointer text-sm capitalize hover:bg-primary hover:text-primary-foreground">
                  {t.genre}
                  <span className="ml-1.5 text-xs opacity-70">{t.count}</span>
                </Badge>
              </Link>
            ))}
            {trending.length === 0 && (
              <p className="text-sm text-muted-foreground">No trending genres yet.</p>
            )}
          </div>
        </section>
      )}

      {results && (
        <div className="mt-6 flex flex-col gap-8">
          <section>
            <h2 className="mb-3 text-sm font-medium text-muted-foreground">People</h2>
            {results.users.length === 0 ? (
              <p className="text-sm text-muted-foreground">No people found.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {results.users.map((u) => (
                  <Link key={u.id} href={`/u/${u.username}`}>
                    <Card className="flex items-center gap-3 p-3 transition-colors hover:border-primary/50">
                      <UserAvatar name={u.name} src={u.avatar_url} className="size-10" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate font-medium">{u.name}</p>
                          <ProfileTypeBadge type={u.profile_type as ProfileType} />
                        </div>
                        <p className="truncate text-sm text-muted-foreground">
                          {u.headline ?? `@${u.username}`}
                        </p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="mb-3 text-sm font-medium text-muted-foreground">Gigs</h2>
            {results.gigs.length === 0 ? (
              <p className="text-sm text-muted-foreground">No gigs found.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {results.gigs.map((g) => (
                  <Link key={g.id} href={`/gigs/${g.id}`}>
                    <Card className="flex items-center justify-between gap-3 p-3 transition-colors hover:border-primary/50">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{g.title}</p>
                        <p className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="size-3" />
                          {g.city}
                          <span className="capitalize">· {g.genre}</span>
                        </p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="size-3" />
                        {formatDate(g.event_date)}
                      </span>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="mb-3 text-sm font-medium text-muted-foreground">Jobs</h2>
            {results.jobs.length === 0 ? (
              <p className="text-sm text-muted-foreground">No jobs found.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {results.jobs.map((j) => (
                  <Link key={j.id} href={`/jobs/${j.id}`}>
                    <Card className="flex items-center gap-3 p-3 transition-colors hover:border-primary/50">
                      <Briefcase className="size-4 shrink-0 text-muted-foreground" />
                      <div className="min-w-0">
                        <p className="truncate font-medium">{j.title}</p>
                        <p className="truncate text-sm text-muted-foreground">
                          {j.company} · {j.location}
                        </p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
