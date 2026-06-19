import { z } from "zod"

/**
 * Structured music-theory & production analysis produced by MugiAI.
 * Shared between the streaming API route (Output.object) and the client
 * `useObject` hook so the report renders progressively as it generates.
 *
 * All fields are required (no `.optional()`) to stay compatible with the
 * provider's strict JSON-schema mode. During streaming, the client receives a
 * deep-partial of this shape, so the UI guards every field.
 */
export const songAnalysisSchema = z.object({
  summary: z.string().describe("A 1-2 sentence plain-language overview of the song's musical identity."),

  keySignature: z.object({
    primaryKey: z.string().describe("e.g. 'G Major'"),
    alternativeKeys: z.array(z.string()).describe("Alternative keys for different vocal ranges, e.g. ['F Major', 'A Major']"),
    reasoning: z.string().describe("Why this key fits the song, in simple language."),
  }),

  timeSignature: z.object({
    signature: z.string().describe("e.g. '4/4', '6/8', '3/4'"),
    explanation: z.string().describe("The groove and feel this time signature creates."),
  }),

  tempo: z.object({
    bpm: z.number().describe("Suggested beats per minute, e.g. 110"),
    range: z.string().describe("A suggested BPM range, e.g. '100-115 BPM'"),
    classification: z.enum(["Slow", "Mid-tempo", "Fast"]),
    explanation: z.string().describe("How the tempo supports the song's energy."),
  }),

  toneMood: z.object({
    emotionalTones: z.array(z.string()).describe("e.g. ['Joyful', 'Reflective', 'Romantic']"),
    energyLevel: z.string().describe("Low, Medium, or High with a short note."),
    listenerExperience: z.string().describe("What the listener should feel."),
  }),

  vocalStyle: z.object({
    maleStyle: z.string(),
    femaleStyle: z.string(),
    groupVocals: z.string(),
    harmonyOpportunities: z.string(),
    adLibs: z.string(),
    callAndResponse: z.string(),
  }),

  instruments: z
    .array(
      z.object({
        name: z.string().describe("Instrument name, e.g. 'Log Drum', '808 Bass'"),
        role: z.string().describe("What this instrument contributes to the arrangement."),
      }),
    )
    .describe("Genre-appropriate instrument recommendations."),

  chordProgressions: z
    .array(
      z.object({
        numerals: z.string().describe("Roman numeral progression, e.g. 'I–V–vi–IV'"),
        chords: z.string().describe("Actual chord names in the primary key, e.g. 'G – D – Em – C'"),
        description: z.string().describe("Where to use it and the feeling it creates."),
      }),
    )
    .describe("2-4 suitable chord progressions."),

  songStructure: z
    .array(
      z.object({
        section: z.string().describe("e.g. 'Intro', 'Verse', 'Pre-Chorus', 'Chorus', 'Bridge', 'Outro'"),
        purpose: z.string().describe("The purpose of this section in plain language."),
      }),
    )
    .describe("Recommended arrangement, in performance order."),

  audience: z.object({
    targetAudience: z.string(),
    platforms: z.array(z.string()).describe("Suitable platforms, e.g. ['Spotify', 'TikTok', 'Radio']"),
    playlistFit: z.string(),
    commercialAppeal: z.string(),
  }),

  performanceNotes: z.object({
    livePerformanceStyle: z.string(),
    bandArrangement: z.string(),
    acousticVersion: z.string(),
    studioApproach: z.string(),
  }),

  producerNotes: z.object({
    mixing: z.string(),
    mastering: z.string(),
    vocalProcessing: z.string(),
    reverbUsage: z.string(),
    stereoImaging: z.string(),
    dynamicRange: z.string(),
  }),
})

export type SongAnalysis = z.infer<typeof songAnalysisSchema>

/** Recursive partial — matches the shape streamed by `useObject` mid-generation. */
export type DeepPartial<T> = T extends (infer U)[]
  ? DeepPartial<U>[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T

export type PartialSongAnalysis = DeepPartial<SongAnalysis>

export const analysisRequestSchema = z.object({
  title: z.string().min(1).max(120),
  genre: z.string().min(1).max(60),
  description: z.string().max(1000).optional().or(z.literal("")),
  mood: z.string().max(120).optional().or(z.literal("")),
})

export type AnalysisRequest = z.infer<typeof analysisRequestSchema>

export const GENRE_PRESETS = [
  "Afrobeats",
  "Gospel",
  "Hip Hop",
  "R&B",
  "Pop",
  "Amapiano",
  "Highlife",
  "Reggae / Dancehall",
  "Jazz",
  "Soul",
  "Electronic / House",
  "Rock",
] as const

export const MOOD_PRESETS = [
  "Joyful",
  "Emotional",
  "Reflective",
  "Romantic",
  "Motivational",
  "Spiritual",
  "Energetic",
] as const
