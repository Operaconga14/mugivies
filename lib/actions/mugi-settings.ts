"use server"

import { revalidatePath } from "next/cache"
import { query } from "@/lib/db"
import { requireUser } from "@/lib/auth"
import { settingsSchema } from "@/lib/mugi-ai/settings"

/** Create or update the current user's MugiAI personalization settings. */
export async function saveMugiSettings(input: unknown) {
  const user = await requireUser()
  const parsed = settingsSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false as const, error: "Invalid settings" }
  }

  const { expertise_level, response_tone, focus, default_genre, default_model } = parsed.data

  await query(
    `INSERT INTO mugi_ai_settings (user_id, expertise_level, response_tone, focus, default_genre, default_model, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, now())
     ON CONFLICT (user_id) DO UPDATE SET
       expertise_level = EXCLUDED.expertise_level,
       response_tone = EXCLUDED.response_tone,
       focus = EXCLUDED.focus,
       default_genre = EXCLUDED.default_genre,
       default_model = EXCLUDED.default_model,
       updated_at = now()`,
    [user.id, expertise_level, response_tone, focus, default_genre || null, default_model],
  )

  revalidatePath("/studio")
  revalidatePath("/studio/settings")
  return { ok: true as const }
}
