"use server"

import { revalidatePath } from "next/cache"
import { query, queryOne } from "@/lib/db"
import { requireUser } from "@/lib/auth"
import { commentSchema, postSchema } from "@/lib/validation"
import { type ActionState, zodError } from "@/lib/action-state"
import type { Comment, ReactionType } from "@/lib/types"

export async function createPost(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser()
  const mediaUrl = String(formData.get("media_url") ?? "")
  const parsed = postSchema.safeParse({
    content: formData.get("content"),
    media_url: mediaUrl,
    media_type: formData.get("media_type") || undefined,
  })
  if (!parsed.success) return zodError(parsed.error)

  await query(
    `INSERT INTO posts (author_id, content, media_url, media_type)
     VALUES ($1,$2,$3,$4)`,
    [
      user.id,
      parsed.data.content,
      parsed.data.media_url || null,
      parsed.data.media_url ? parsed.data.media_type ?? "image" : null,
    ],
  )
  revalidatePath("/feed")
  return { ok: true }
}

/** Fetch comments for a post (used by the lazy comment loader). */
export async function fetchComments(postId: string): Promise<Comment[]> {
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

export async function deletePost(postId: string) {
  const user = await requireUser()
  await query(`DELETE FROM posts WHERE id = $1 AND author_id = $2`, [postId, user.id])
  revalidatePath("/feed")
}

/** Toggle a reaction. Re-clicking the same type removes it. */
export async function toggleReaction(postId: string, type: ReactionType) {
  const user = await requireUser()

  const existing = await queryOne<{ type: ReactionType }>(
    `SELECT type FROM reactions WHERE post_id = $1 AND user_id = $2`,
    [postId, user.id],
  )

  if (existing && existing.type === type) {
    await query(`DELETE FROM reactions WHERE post_id = $1 AND user_id = $2`, [
      postId,
      user.id,
    ])
  } else {
    await query(
      `INSERT INTO reactions (post_id, user_id, type) VALUES ($1,$2,$3)
       ON CONFLICT (post_id, user_id) DO UPDATE SET type = EXCLUDED.type`,
      [postId, user.id, type],
    )
    // Notify the author (skip self-reactions).
    const author = await queryOne<{ author_id: string }>(
      `SELECT author_id FROM posts WHERE id = $1`,
      [postId],
    )
    if (author && author.author_id !== user.id) {
      await query(
        `INSERT INTO notifications (user_id, actor_id, type, entity_id, body)
         VALUES ($1,$2,'reaction',$3,$4)`,
        [author.author_id, user.id, postId, `${user.name} reacted to your post`],
      )
    }
  }
  revalidatePath("/feed")
}

export async function addComment(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser()
  const parsed = commentSchema.safeParse({
    post_id: formData.get("post_id"),
    content: formData.get("content"),
  })
  if (!parsed.success) return zodError(parsed.error)

  await query(
    `INSERT INTO comments (post_id, author_id, content) VALUES ($1,$2,$3)`,
    [parsed.data.post_id, user.id, parsed.data.content],
  )

  const author = await queryOne<{ author_id: string }>(
    `SELECT author_id FROM posts WHERE id = $1`,
    [parsed.data.post_id],
  )
  if (author && author.author_id !== user.id) {
    await query(
      `INSERT INTO notifications (user_id, actor_id, type, entity_id, body)
       VALUES ($1,$2,'comment',$3,$4)`,
      [author.author_id, user.id, parsed.data.post_id, `${user.name} commented on your post`],
    )
  }

  revalidatePath("/feed")
  revalidatePath(`/post/${parsed.data.post_id}`)
  return { ok: true }
}
