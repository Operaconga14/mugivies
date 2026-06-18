import "server-only"
import { query, queryOne } from "@/lib/db"
import type { Profile, User } from "@/lib/types"

export interface FullProfile extends User, Omit<Profile, "user_id"> {
  follower_count: number
  following_count: number
  viewer_follows: boolean
}

export async function getProfileByUsername(
  username: string,
  viewerId: string | null,
): Promise<FullProfile | null> {
  return queryOne<FullProfile>(
    `SELECT u.id, u.email, u.username, u.name, u.profile_type, u.avatar_url, u.created_at,
            p.headline, p.bio, p.city, p.country, p.website, p.genres, p.instruments,
            p.socials, p.banner_url, p.gallery,
            (SELECT count(*)::int FROM follows f WHERE f.following_id = u.id) AS follower_count,
            (SELECT count(*)::int FROM follows f WHERE f.follower_id = u.id) AS following_count,
            EXISTS(SELECT 1 FROM follows f WHERE f.follower_id = $2 AND f.following_id = u.id) AS viewer_follows
       FROM users u
       LEFT JOIN profiles p ON p.user_id = u.id
      WHERE u.username = $1`,
    [username, viewerId],
  )
}

export async function getMyProfile(userId: string): Promise<FullProfile | null> {
  const row = await queryOne<{ username: string }>(
    `SELECT username FROM users WHERE id = $1`,
    [userId],
  )
  if (!row) return null
  return getProfileByUsername(row.username, userId)
}

export interface SuggestedUser {
  id: string
  name: string
  username: string
  avatar_url: string | null
  profile_type: string
  headline: string | null
}

/** People the viewer doesn't follow yet, ordered by popularity. */
export async function getSuggestedUsers(
  viewerId: string,
  limit = 5,
): Promise<SuggestedUser[]> {
  return query<SuggestedUser>(
    `SELECT u.id, u.name, u.username, u.avatar_url, u.profile_type, p.headline
       FROM users u
       LEFT JOIN profiles p ON p.user_id = u.id
      WHERE u.id <> $1
        AND u.id NOT IN (SELECT following_id FROM follows WHERE follower_id = $1)
      ORDER BY (SELECT count(*) FROM follows f WHERE f.following_id = u.id) DESC
      LIMIT $2`,
    [viewerId, limit],
  )
}
