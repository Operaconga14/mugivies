import "server-only"
import { query } from "@/lib/db"
import type { SongAnalysis } from "@/lib/mugi-ai/schema"

export interface SavedAnalysis {
  id: string
  title: string
  genre: string
  mood: string | null
  description: string | null
  analysis: SongAnalysis
  created_at: string
}

/** List the current user's saved MugiAI analyses, newest first. */
export async function getUserAnalyses(userId: string, limit = 20): Promise<SavedAnalysis[]> {
  return query<SavedAnalysis>(
    `SELECT id, title, genre, mood, description, analysis, created_at
       FROM song_analyses
      WHERE user_id = $1
      ORDER BY created_at DESC
      LIMIT $2`,
    [userId, limit],
  )
}
