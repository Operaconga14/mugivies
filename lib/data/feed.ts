import "server-only"
import { query, queryOne } from "@/lib/db"
import type { Comment, Post } from "@/lib/types"

const POST_SELECT = `
  SELECT p.id, p.author_id, p.content, p.media_url, p.media_type, p.created_at,
         u.name AS author_name, u.username AS author_username,
         u.avatar_url AS author_avatar, u.profile_type AS author_type,
         (SELECT count(*)::int FROM reactions r WHERE r.post_id = p.id) AS reaction_count,
         (SELECT count(*)::int FROM comments c WHERE c.post_id = p.id) AS comment_count,
         (SELECT r2.type FROM reactions r2 WHERE r2.post_id = p.id AND r2.user_id = $1) AS viewer_reacted
    FROM posts p
    JOIN users u ON u.id = p.author_id
`

/** Global feed, newest first. `viewerId` powers the "did I react" flag. */
export async function getFeed(viewerId: string | null, limit = 30): Promise<Post[]> {
  return query<Post>(
    `${POST_SELECT} ORDER BY p.created_at DESC LIMIT $2`,
    [viewerId, limit],
  )
}

/** Feed scoped to people the viewer follows (plus their own posts). */
export async function getFollowingFeed(viewerId: string, limit = 30): Promise<Post[]> {
  return query<Post>(
    `${POST_SELECT}
      WHERE p.author_id = $1
         OR p.author_id IN (SELECT following_id FROM follows WHERE follower_id = $1)
      ORDER BY p.created_at DESC LIMIT $2`,
    [viewerId, limit],
  )
}

export async function getPost(id: string, viewerId: string | null): Promise<Post | null> {
  return queryOne<Post>(`${POST_SELECT} WHERE p.id = $2`, [viewerId, id])
}

export async function getUserPosts(authorId: string, viewerId: string | null): Promise<Post[]> {
  return query<Post>(
    `${POST_SELECT} WHERE p.author_id = $2 ORDER BY p.created_at DESC LIMIT 40`,
    [viewerId, authorId],
  )
}

export async function getComments(postId: string): Promise<Comment[]> {
  return query<Comment>(
    `SELECT c.id, c.post_id, c.author_id, c.content, c.created_at,
            u.name AS author_name, u.username AS author_username, u.avatar_url AS author_avatar
       FROM comments c
       JOIN users u ON u.id = c.author_id
      WHERE c.post_id = $1
      ORDER BY c.created_at ASC`,
    [postId],
  )
}
