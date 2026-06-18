"use server"

import { redirect } from "next/navigation"
import { query, queryOne, withTransaction } from "@/lib/db"
import {
  createSession,
  destroySession,
  hashPassword,
  verifyPassword,
} from "@/lib/auth"
import { loginSchema, signupSchema } from "@/lib/validation"
import { type ActionState, zodError } from "@/lib/action-state"

export async function signup(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    username: String(formData.get("username") ?? "").toLowerCase(),
    email: String(formData.get("email") ?? "").toLowerCase(),
    password: formData.get("password"),
    profile_type: formData.get("profile_type"),
  })
  if (!parsed.success) return zodError(parsed.error)

  const { name, username, email, password, profile_type } = parsed.data

  const existing = await queryOne<{ id: string }>(
    `SELECT id FROM users WHERE email = $1 OR username = $2`,
    [email, username],
  )
  if (existing) {
    return { ok: false, error: "That email or username is already taken." }
  }

  const password_hash = await hashPassword(password)

  let userId: string
  try {
    userId = await withTransaction(async (client) => {
      const { rows } = await client.query(
        `INSERT INTO users (name, username, email, password_hash, profile_type)
         VALUES ($1,$2,$3,$4,$5) RETURNING id`,
        [name, username, email, password_hash, profile_type],
      )
      const id = rows[0].id as string
      await client.query(`INSERT INTO profiles (user_id) VALUES ($1)`, [id])
      return id
    })
  } catch {
    return { ok: false, error: "Could not create your account. Try again." }
  }

  await createSession(userId)
  redirect("/feed")
}

export async function login(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? "").toLowerCase(),
    password: formData.get("password"),
  })
  if (!parsed.success) return zodError(parsed.error)

  const user = await queryOne<{ id: string; password_hash: string }>(
    `SELECT id, password_hash FROM users WHERE email = $1`,
    [parsed.data.email],
  )
  if (!user || !(await verifyPassword(parsed.data.password, user.password_hash))) {
    return { ok: false, error: "Invalid email or password." }
  }

  await createSession(user.id)
  redirect("/feed")
}

export async function logout() {
  await destroySession()
  redirect("/")
}
