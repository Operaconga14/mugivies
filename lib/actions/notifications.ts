"use server"

import { revalidatePath } from "next/cache"
import { query } from "@/lib/db"
import { requireUser } from "@/lib/auth"

export async function markNotificationsRead() {
  const user = await requireUser()
  await query(
    `UPDATE notifications SET read_at = now() WHERE user_id = $1 AND read_at IS NULL`,
    [user.id],
  )
  revalidatePath("/notifications")
}
