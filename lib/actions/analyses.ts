"use server"

import { revalidatePath } from "next/cache"
import { query } from "@/lib/db"
import { requireUser } from "@/lib/auth"
import { analysisRequestSchema, songAnalysisSchema } from "@/lib/mugi-ai/schema"

/** Persist a completed MugiAI analysis report for the current user. */
export async function saveAnalysis(input: {
  title: string
  genre: string
  mood?: string
  description?: string
  analysis: unknown
}) {
  const user = await requireUser()

  const meta = analysisRequestSchema.safeParse({
    title: input.title,
    genre: input.genre,
    mood: input.mood ?? "",
    description: input.description ?? "",
  })
  const analysis = songAnalysisSchema.safeParse(input.analysis)

  if (!meta.success || !analysis.success) {
    return { ok: false as const, error: "Invalid analysis data" }
  }

  const rows = await query<{ id: string }>(
    `INSERT INTO song_analyses (user_id, title, genre, mood, description, analysis)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [
      user.id,
      meta.data.title,
      meta.data.genre,
      meta.data.mood || null,
      meta.data.description || null,
      JSON.stringify(analysis.data),
    ],
  )

  revalidatePath("/studio")
  return { ok: true as const, id: rows[0].id }
}

/** Delete one of the current user's saved analyses. */
export async function deleteAnalysis(id: string) {
  const user = await requireUser()
  await query(`DELETE FROM song_analyses WHERE id = $1 AND user_id = $2`, [id, user.id])
  revalidatePath("/studio")
  return { ok: true as const }
}
