"use server"

import { revalidatePath } from "next/cache"
import { query, queryOne } from "@/lib/db"
import { requireUser } from "@/lib/auth"

export async function toggleFollow(targetId: string) {
  const user = await requireUser()
  if (user.id === targetId) return

  const existing = await queryOne<{ follower_id: string }>(
    `SELECT follower_id FROM follows WHERE follower_id = $1 AND following_id = $2`,
    [user.id, targetId],
  )

  if (existing) {
    await query(
      `DELETE FROM follows WHERE follower_id = $1 AND following_id = $2`,
      [user.id, targetId],
    )
  } else {
    await query(
      `INSERT INTO follows (follower_id, following_id) VALUES ($1,$2)
       ON CONFLICT DO NOTHING`,
      [user.id, targetId],
    )
    await query(
      `INSERT INTO notifications (user_id, actor_id, type, entity_id, body)
       VALUES ($1,$2,'follow',$2,$3)`,
      [targetId, user.id, `${user.name} started following you`],
    )
  }
  revalidatePath("/feed")
  revalidatePath("/discover")
}
