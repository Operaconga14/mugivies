import "server-only"
import { query, queryOne } from "@/lib/db"
import type { Notification } from "@/lib/types"

export interface SearchResults {
  users: {
    id: string
    name: string
    username: string
    avatar_url: string | null
    profile_type: string
    headline: string | null
  }[]
  gigs: { id: string; title: string; city: string; genre: string; event_date: string }[]
  jobs: { id: string; title: string; company: string; location: string }[]
}

export async function search(q: string, viewerId: string | null): Promise<SearchResults> {
  const like = `%${q}%`
  const [users, gigs, jobs] = await Promise.all([
    query<SearchResults["users"][number]>(
      `SELECT u.id, u.name, u.username, u.avatar_url, u.profile_type, p.headline
         FROM users u LEFT JOIN profiles p ON p.user_id = u.id
        WHERE u.name ILIKE $1 OR u.username ILIKE $1 OR p.headline ILIKE $1
        LIMIT 12`,
      [like],
    ),
    query<SearchResults["gigs"][number]>(
      `SELECT id, title, city, genre, event_date FROM gigs
        WHERE title ILIKE $1 OR venue_name ILIKE $1 OR city ILIKE $1
        ORDER BY event_date ASC LIMIT 12`,
      [like],
    ),
    query<SearchResults["jobs"][number]>(
      `SELECT id, title, company, location FROM jobs
        WHERE status = 'open' AND (title ILIKE $1 OR company ILIKE $1 OR location ILIKE $1)
        ORDER BY created_at DESC LIMIT 12`,
      [like],
    ),
  ])
  void viewerId
  return { users, gigs, jobs }
}

/** Trending genres by gig + post activity. */
export async function getTrendingGenres(limit = 8): Promise<{ genre: string; count: number }[]> {
  return query<{ genre: string; count: number }>(
    `SELECT genre, count(*)::int AS count
       FROM gigs
      WHERE event_date >= now() - interval '60 days'
      GROUP BY genre
      ORDER BY count DESC
      LIMIT $1`,
    [limit],
  )
}

export async function getNotifications(userId: string): Promise<Notification[]> {
  return query<Notification>(
    `SELECT n.id, n.user_id, n.actor_id, n.type, n.entity_id, n.body, n.read_at, n.created_at,
            u.name AS actor_name, u.username AS actor_username, u.avatar_url AS actor_avatar
       FROM notifications n
       LEFT JOIN users u ON u.id = n.actor_id
      WHERE n.user_id = $1
      ORDER BY n.created_at DESC
      LIMIT 40`,
    [userId],
  )
}

export async function getUnreadNotificationCount(userId: string): Promise<number> {
  const row = await queryOne<{ count: number }>(
    `SELECT count(*)::int AS count FROM notifications WHERE user_id = $1 AND read_at IS NULL`,
    [userId],
  )
  return row?.count ?? 0
}
