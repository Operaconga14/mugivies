import { z } from "zod"
import { DEFAULT_MODEL_ID, isValidModelId } from "@/lib/mugi-ai/models"

export type ExpertiseLevel = "beginner" | "intermediate" | "pro"
export type ResponseTone = "encouraging" | "concise" | "technical" | "playful"
export type MugiFocus = "balanced" | "production" | "theory" | "songwriting" | "performance"

export interface MugiSettings {
  expertise_level: ExpertiseLevel
  response_tone: ResponseTone
  focus: MugiFocus
  default_genre: string | null
  default_model: string
}

export const DEFAULT_SETTINGS: MugiSettings = {
  expertise_level: "intermediate",
  response_tone: "encouraging",
  focus: "balanced",
  default_genre: null,
  default_model: DEFAULT_MODEL_ID,
}

export const EXPERTISE_OPTIONS: { value: ExpertiseLevel; label: string; hint: string }[] = [
  { value: "beginner", label: "Beginner", hint: "Plain language, minimal jargon, explains every term." },
  { value: "intermediate", label: "Intermediate", hint: "Balanced detail with light music theory." },
  { value: "pro", label: "Pro", hint: "Dense, technical, assumes deep theory knowledge." },
]

export const TONE_OPTIONS: { value: ResponseTone; label: string; hint: string }[] = [
  { value: "encouraging", label: "Encouraging", hint: "Warm, supportive, motivating." },
  { value: "concise", label: "Concise", hint: "Short and to the point." },
  { value: "technical", label: "Technical", hint: "Precise, analytical, no fluff." },
  { value: "playful", label: "Playful", hint: "Casual and fun." },
]

export const FOCUS_OPTIONS: { value: MugiFocus; label: string; hint: string }[] = [
  { value: "balanced", label: "Balanced", hint: "Even coverage across all areas." },
  { value: "production", label: "Production", hint: "Lean into mixing, sound design, and arrangement." },
  { value: "theory", label: "Music theory", hint: "Emphasize harmony, key, and chord choices." },
  { value: "songwriting", label: "Songwriting", hint: "Prioritize structure, hooks, and lyrics." },
  { value: "performance", label: "Performance", hint: "Focus on live arrangement and delivery." },
]

export const EXPERTISE_LABELS = Object.fromEntries(EXPERTISE_OPTIONS.map((o) => [o.value, o.label])) as Record<
  ExpertiseLevel,
  string
>
export const TONE_LABELS = Object.fromEntries(TONE_OPTIONS.map((o) => [o.value, o.label])) as Record<
  ResponseTone,
  string
>
export const FOCUS_LABELS = Object.fromEntries(FOCUS_OPTIONS.map((o) => [o.value, o.label])) as Record<
  MugiFocus,
  string
>

export const settingsSchema = z.object({
  expertise_level: z.enum(["beginner", "intermediate", "pro"]),
  response_tone: z.enum(["encouraging", "concise", "technical", "playful"]),
  focus: z.enum(["balanced", "production", "theory", "songwriting", "performance"]),
  default_genre: z.string().max(60).optional().or(z.literal("")),
  default_model: z.string().refine(isValidModelId, "Unknown model"),
})

export type SettingsInput = z.infer<typeof settingsSchema>

/**
 * Build the personalization instructions injected into MugiAI's system prompt.
 */
export function buildPersonaInstructions(s: MugiSettings): string {
  const expertise: Record<ExpertiseLevel, string> = {
    beginner:
      "The user is a beginner. Use plain, everyday language, avoid jargon, and briefly explain any musical term you use.",
    intermediate:
      "The user has intermediate knowledge. Use a balanced amount of music theory and keep explanations approachable.",
    pro: "The user is an experienced professional. Be precise and technical, and assume deep music-theory knowledge.",
  }
  const tone: Record<ResponseTone, string> = {
    encouraging: "Keep the tone warm, supportive, and motivating.",
    concise: "Keep the tone concise and direct; avoid filler.",
    technical: "Keep the tone analytical, precise, and neutral.",
    playful: "Keep the tone casual, friendly, and lightly playful.",
  }
  const focus: Record<MugiFocus, string> = {
    balanced: "Give balanced attention to every section of the analysis.",
    production: "Put extra emphasis on production: mixing, sound design, and arrangement details.",
    theory: "Put extra emphasis on music theory: key, harmony, and chord-progression choices.",
    songwriting: "Put extra emphasis on songwriting: structure, hooks, and lyrical phrasing.",
    performance: "Put extra emphasis on live performance and arrangement for the stage.",
  }
  return [expertise[s.expertise_level], tone[s.response_tone], focus[s.focus]].join(" ")
}
