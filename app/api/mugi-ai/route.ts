import { generateText } from "ai"
import { getCurrentUser } from "@/lib/auth"
import { analysisRequestSchema } from "@/lib/mugi-ai/schema"
import { huggingface, hasHuggingFaceToken } from "@/lib/mugi-ai/provider"
import { resolveModelId } from "@/lib/mugi-ai/models"
import { getMugiSettings } from "@/lib/data/mugi-settings"
import { buildPersonaInstructions } from "@/lib/mugi-ai/settings"
import { parseAnalysis } from "@/lib/mugi-ai/parse"

// Never use the edge runtime with the AI SDK.
export const maxDuration = 60

// Exact JSON shape MugiAI must return. Mirrors songAnalysisSchema.
const JSON_TEMPLATE = `{
  "summary": string,
  "keySignature": { "primaryKey": string, "alternativeKeys": string[], "reasoning": string },
  "timeSignature": { "signature": string, "explanation": string },
  "tempo": { "bpm": number, "range": string, "classification": "Slow" | "Mid-tempo" | "Fast", "explanation": string },
  "toneMood": { "emotionalTones": string[], "energyLevel": string, "listenerExperience": string },
  "vocalStyle": { "maleStyle": string, "femaleStyle": string, "groupVocals": string, "harmonyOpportunities": string, "adLibs": string, "callAndResponse": string },
  "instruments": [ { "name": string, "role": string } ],
  "chordProgressions": [ { "numerals": string, "chords": string, "description": string } ],
  "songStructure": [ { "section": string, "purpose": string } ],
  "audience": { "targetAudience": string, "platforms": string[], "playlistFit": string, "commercialAppeal": string },
  "performanceNotes": { "livePerformanceStyle": string, "bandArrangement": string, "acousticVersion": string, "studioApproach": string },
  "producerNotes": { "mixing": string, "mastering": string, "vocalProcessing": string, "reverbUsage": string, "stereoImaging": string, "dynamicRange": string }
}`

const BASE_PROMPT = `You are MugiAI, the in-house music theory and production analyst for the MuGivies music community.

For every song concept you receive, produce a complete, accurate music analysis report that is:
- Educational: explain WHY, while staying genuinely useful.
- Genre-aware: tailor key, tempo, instruments, chord choices, and production notes to the stated genre (e.g. Afrobeats favors log drums, shakers, percussion, electric piano; Gospel favors piano, organ, strings, choir; Hip Hop favors 808 bass, trap drums, synth pads).
- Concrete: give real keys, real BPM numbers, real chord names derived from the recommended key, and real Roman-numeral progressions.

Fill EVERY field. Keep each explanation concise (1-3 sentences). Derive the actual chord names from the primary key you recommend. Provide 4-6 instruments, 2-4 chord progressions, and a full song structure.

CRITICAL: Respond with ONLY a single valid JSON object matching exactly this shape (no markdown, no code fences, no commentary):
${JSON_TEMPLATE}`

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) {
    return new Response("Unauthorized", { status: 401 })
  }

  if (!hasHuggingFaceToken()) {
    return new Response("MugiAI is not configured: missing HF_TOKEN.", { status: 503 })
  }

  const body = await req.json()
  const parsed = analysisRequestSchema.safeParse(body)
  if (!parsed.success) {
    return new Response("Invalid request", { status: 400 })
  }

  const { title, genre, description, mood } = parsed.data

  // Per-user personalization + model selection.
  const settings = await getMugiSettings(user.id)
  const requestedModel = typeof body.model === "string" ? body.model : settings.default_model
  const modelId = resolveModelId(requestedModel)
  const persona = buildPersonaInstructions(settings)

  const prompt = [
    `Analyze this song concept and produce the full music analysis report as JSON.`,
    `Title: ${title}`,
    `Genre: ${genre}`,
    mood ? `Intended mood: ${mood}` : null,
    description ? `Concept / lyrics / notes: ${description}` : null,
  ]
    .filter(Boolean)
    .join("\n")

  let raw: string
  try {
    const result = await generateText({
      model: huggingface(modelId),
      system: `${BASE_PROMPT}\n\nPersonalization for this user: ${persona}`,
      prompt,
      maxOutputTokens: 2400,
      temperature: 0.7,
    })
    raw = result.text
  } catch (err) {
    console.log("[v0] MugiAI generation error:", err instanceof Error ? err.message : err)
    return new Response("The selected model failed to respond. Try another model in Settings.", { status: 502 })
  }

  const analysis = parseAnalysis(raw)
  if (!analysis) {
    console.log("[v0] MugiAI could not parse model output. First 200 chars:", raw.slice(0, 200))
    return new Response("MugiAI returned an unreadable result. Please try again or pick another model.", {
      status: 422,
    })
  }

  // Stream the validated JSON in small chunks so the client's useObject hook
  // renders the report progressively.
  const json = JSON.stringify(analysis)
  const encoder = new TextEncoder()
  const CHUNK = 48
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (let i = 0; i < json.length; i += CHUNK) {
        controller.enqueue(encoder.encode(json.slice(i, i + CHUNK)))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  })
}
