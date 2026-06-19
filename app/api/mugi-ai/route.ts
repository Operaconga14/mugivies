import { streamText, Output } from "ai"
import { getCurrentUser } from "@/lib/auth"
import { songAnalysisSchema, analysisRequestSchema } from "@/lib/mugi-ai/schema"

// Never use the edge runtime with the AI SDK.
export const maxDuration = 60

const SYSTEM_PROMPT = `You are MugiAI, the in-house music theory and production analyst for the MuGivies music community.

For every song concept you receive, produce a complete, accurate music analysis report. Your guidance must be:
- Educational: explain WHY in simple language a beginner can follow, while staying genuinely useful to experienced producers.
- Genre-aware: tailor key, tempo, instruments, chord choices, and production notes to the stated genre (e.g. Afrobeats favors log drums, shakers, percussion, electric piano; Gospel favors piano, organ, strings, choir; Hip Hop favors 808 bass, trap drums, synth pads).
- Concrete: give real keys, real BPM numbers, real chord names derived from the recommended key, and real Roman-numeral progressions.
- Encouraging and practical.

Always fill every field. Keep each explanation concise (1-3 sentences). Derive the actual chord names from the primary key you recommend.`

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) {
    return new Response("Unauthorized", { status: 401 })
  }

  const body = await req.json()
  const parsed = analysisRequestSchema.safeParse(body)
  if (!parsed.success) {
    return new Response("Invalid request", { status: 400 })
  }

  const { title, genre, description, mood } = parsed.data

  const prompt = [
    `Analyze this song concept and produce the full music analysis report.`,
    `Title: ${title}`,
    `Genre: ${genre}`,
    mood ? `Intended mood: ${mood}` : null,
    description ? `Concept / lyrics / notes: ${description}` : null,
  ]
    .filter(Boolean)
    .join("\n")

  const result = streamText({
    model: "openai/gpt-5.4-mini",
    system: SYSTEM_PROMPT,
    prompt,
    output: Output.object({ schema: songAnalysisSchema }),
  })

  return result.toTextStreamResponse()
}
