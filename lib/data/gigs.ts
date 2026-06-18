import "server-only"
import { query, queryOne } from "@/lib/db"
import type { Gig } from "@/lib/types"

const GIG_SELECT = `
  SELECT g.id, g.host_id, g.title, g.description, g.venue_name, g.city, g.country,
         g.genre, g.event_date, g.payment_min, g.payment_max, g.currency,
         g.capacity, g.image_url, g.status, g.created_at,
         u.name AS host_name, u.username AS host_username, u.avatar_url AS host_avatar,
         (SELECT count(*)::int FROM gig_rsvps r WHERE r.gig_id = g.id) AS rsvp_count,
         (SELECT r2.status FROM gig_rsvps r2 WHERE r2.gig_id = g.id AND r2.user_id = $1) AS viewer_rsvp
    FROM gigs g
    JOIN users u ON u.id = g.host_id
`

export interface GigFilters {
  q?: string
  genre?: string
  city?: string
  upcoming?: boolean
}

export async function getGigs(
  viewerId: string | null,
  filters: GigFilters = {},
): Promise<Gig[]> {
  const where: string[] = []
  const params: unknown[] = [viewerId]

  if (filters.q) {
    params.push(`%${filters.q}%`)
    where.push(`(g.title ILIKE $${params.length} OR g.venue_name ILIKE $${params.length})`)
  }
  if (filters.genre) {
    params.push(filters.genre)
    where.push(`g.genre = $${params.length}`)
  }
  if (filters.city) {
    params.push(`%${filters.city}%`)
    where.push(`g.city ILIKE $${params.length}`)
  }
  if (filters.upcoming) {
    where.push(`g.event_date >= now()`)
  }

  const clause = where.length ? `WHERE ${where.join(" AND ")}` : ""
  return query<Gig>(`${GIG_SELECT} ${clause} ORDER BY g.event_date ASC LIMIT 60`, params)
}

export async function getGig(id: string, viewerId: string | null): Promise<Gig | null> {
  return queryOne<Gig>(`${GIG_SELECT} WHERE g.id = $2`, [viewerId, id])
}

export async function getUserGigs(hostId: string, viewerId: string | null): Promise<Gig[]> {
  return query<Gig>(
    `${GIG_SELECT} WHERE g.host_id = $2 ORDER BY g.event_date DESC LIMIT 40`,
    [viewerId, hostId],
  )
}

/** Distinct cities for the filter dropdown. */
export async function getGigCities(): Promise<string[]> {
  const rows = await query<{ city: string }>(
    `SELECT DISTINCT city FROM gigs ORDER BY city ASC LIMIT 50`,
  )
  return rows.map((r) => r.city)
}
