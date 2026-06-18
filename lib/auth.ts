import "server-only"
import { cookies } from "next/headers"
import { cache } from "react"
import bcrypt from "bcryptjs"
import { query, queryOne } from "@/lib/db"
import type { User } from "@/lib/types"

const SESSION_COOKIE = "mu_session"
const SESSION_TTL_DAYS = 30

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

/** Create a server-side session row and set the session cookie. */
export async function createSession(userId: string) {
  const expires = new Date(Date.now() + SESSION_TTL_DAYS * 864e5)
  const row = await queryOne<{ id: string }>(
    `INSERT INTO sessions (user_id, expires_at) VALUES ($1, $2) RETURNING id`,
    [userId, expires],
  )
  const store = await cookies()
  store.set(SESSION_COOKIE, row!.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  })
}

export async function destroySession() {
  const store = await cookies()
  const id = store.get(SESSION_COOKIE)?.value
  if (id) {
    await query(`DELETE FROM sessions WHERE id = $1`, [id])
    store.delete(SESSION_COOKIE)
  }
}

/**
 * Resolve the current user from the session cookie.
 * Cached per-request so multiple components share one DB round trip.
 */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const store = await cookies()
  const sessionId = store.get(SESSION_COOKIE)?.value
  if (!sessionId) return null

  const user = await queryOne<User>(
    `SELECT u.id, u.email, u.username, u.name, u.profile_type, u.avatar_url, u.created_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
      WHERE s.id = $1 AND s.expires_at > now()`,
    [sessionId],
  )
  return user
})

/** Throwing variant for server actions that require auth. */
export async function requireUser(): Promise<User> {
  const user = await getCurrentUser()
  if (!user) throw new Error("UNAUTHORIZED")
  return user
}
