"use server"

import { revalidatePath } from "next/cache"
import { query } from "@/lib/db"
import { requireUser } from "@/lib/auth"
import { profileSchema } from "@/lib/validation"
import { type ActionState, zodError } from "@/lib/action-state"

export async function updateProfile(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser()
  const genres = String(formData.get("genres") ?? "")
    .split(",")
    .map((g) => g.trim())
    .filter(Boolean)
  const instruments = String(formData.get("instruments") ?? "")
    .split(",")
    .map((i) => i.trim())
    .filter(Boolean)

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    headline: formData.get("headline"),
    bio: formData.get("bio"),
    city: formData.get("city"),
    country: formData.get("country"),
    website: formData.get("website"),
    genres,
    instruments,
    avatar_url: formData.get("avatar_url") || "",
    banner_url: formData.get("banner_url") || "",
  })
  if (!parsed.success) return zodError(parsed.error)
  const d = parsed.data

  if (d.avatar_url) {
    await query(`UPDATE users SET name = $1, avatar_url = $2, updated_at = now() WHERE id = $3`, [
      d.name,
      d.avatar_url,
      user.id,
    ])
  } else {
    await query(`UPDATE users SET name = $1, updated_at = now() WHERE id = $2`, [
      d.name,
      user.id,
    ])
  }

  await query(
    `INSERT INTO profiles (user_id, headline, bio, city, country, website, genres, instruments, banner_url, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9, now())
     ON CONFLICT (user_id) DO UPDATE SET
       headline = EXCLUDED.headline,
       bio = EXCLUDED.bio,
       city = EXCLUDED.city,
       country = EXCLUDED.country,
       website = EXCLUDED.website,
       genres = EXCLUDED.genres,
       instruments = EXCLUDED.instruments,
       banner_url = COALESCE(NULLIF(EXCLUDED.banner_url, ''), profiles.banner_url),
       updated_at = now()`,
    [
      user.id,
      d.headline || null,
      d.bio || null,
      d.city || null,
      d.country || null,
      d.website || null,
      genres,
      instruments,
      d.banner_url || null,
    ],
  )

  revalidatePath("/settings/profile")
  revalidatePath(`/u/${user.username}`)
  return { ok: true }
}
