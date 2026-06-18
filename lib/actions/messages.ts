"use server"

import { revalidatePath } from "next/cache"
import { query } from "@/lib/db"
import { requireUser } from "@/lib/auth"
import { messageSchema } from "@/lib/validation"
import { type ActionState, zodError } from "@/lib/action-state"

export async function sendMessage(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser()
  const parsed = messageSchema.safeParse({
    recipient_id: formData.get("recipient_id"),
    content: formData.get("content"),
  })
  if (!parsed.success) return zodError(parsed.error)
  if (parsed.data.recipient_id === user.id) {
    return { ok: false, error: "You can't message yourself." }
  }

  await query(
    `INSERT INTO messages (sender_id, recipient_id, content) VALUES ($1,$2,$3)`,
    [user.id, parsed.data.recipient_id, parsed.data.content],
  )
  await query(
    `INSERT INTO notifications (user_id, actor_id, type, entity_id, body)
     VALUES ($1,$2,'message',$2,$3)`,
    [parsed.data.recipient_id, user.id, `${user.name} sent you a message`],
  )

  revalidatePath(`/messages/${parsed.data.recipient_id}`)
  revalidatePath("/messages")
  return { ok: true }
}

export async function markThreadRead(partnerId: string) {
  const user = await requireUser()
  await query(
    `UPDATE messages SET read_at = now()
      WHERE recipient_id = $1 AND sender_id = $2 AND read_at IS NULL`,
    [user.id, partnerId],
  )
  revalidatePath("/messages")
}
