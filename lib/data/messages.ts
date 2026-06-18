import "server-only"
import { query, queryOne } from "@/lib/db"
import type { Conversation, Message, User } from "@/lib/types"

/** Conversation list: most recent message per counterpart, with unread counts. */
export async function getConversations(userId: string): Promise<Conversation[]> {
  return query<Conversation>(
    `WITH partners AS (
       SELECT CASE WHEN sender_id = $1 THEN recipient_id ELSE sender_id END AS partner_id,
              max(created_at) AS last_at
         FROM messages
        WHERE sender_id = $1 OR recipient_id = $1
        GROUP BY partner_id
     )
     SELECT u.id AS user_id, u.name, u.username, u.avatar_url,
            (SELECT content FROM messages m
               WHERE (m.sender_id = $1 AND m.recipient_id = u.id)
                  OR (m.sender_id = u.id AND m.recipient_id = $1)
               ORDER BY m.created_at DESC LIMIT 1) AS last_message,
            pt.last_at,
            (SELECT count(*)::int FROM messages m2
               WHERE m2.sender_id = u.id AND m2.recipient_id = $1 AND m2.read_at IS NULL) AS unread
       FROM partners pt
       JOIN users u ON u.id = pt.partner_id
      ORDER BY pt.last_at DESC`,
    [userId],
  )
}

export async function getThread(
  userId: string,
  partnerId: string,
): Promise<Message[]> {
  return query<Message>(
    `SELECT id, sender_id, recipient_id, content, read_at, created_at
       FROM messages
      WHERE (sender_id = $1 AND recipient_id = $2)
         OR (sender_id = $2 AND recipient_id = $1)
      ORDER BY created_at ASC
      LIMIT 200`,
    [userId, partnerId],
  )
}

export async function getMessagePartner(id: string): Promise<User | null> {
  return queryOne<User>(
    `SELECT id, email, username, name, profile_type, avatar_url, created_at
       FROM users WHERE id = $1`,
    [id],
  )
}

export async function getUnreadMessageCount(userId: string): Promise<number> {
  const row = await queryOne<{ count: number }>(
    `SELECT count(*)::int AS count FROM messages WHERE recipient_id = $1 AND read_at IS NULL`,
    [userId],
  )
  return row?.count ?? 0
}
