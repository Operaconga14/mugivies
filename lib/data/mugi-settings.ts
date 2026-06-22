import "server-only"
import { query } from "@/lib/db"
import { DEFAULT_SETTINGS, type MugiSettings } from "@/lib/mugi-ai/settings"
import { resolveModelId } from "@/lib/mugi-ai/models"

/** Fetch a user's MugiAI settings, falling back to defaults when unset. */
export async function getMugiSettings(userId: string): Promise<MugiSettings> {
  const rows = await query<MugiSettings>(
    `SELECT expertise_level, response_tone, focus, default_genre, default_model
       FROM mugi_ai_settings
      WHERE user_id = $1`,
    [userId],
  )
  if (rows.length === 0) return DEFAULT_SETTINGS
  const row = rows[0]
  return { ...row, default_model: resolveModelId(row.default_model) }
}
