import { songAnalysisSchema, type SongAnalysis } from "@/lib/mugi-ai/schema"

/**
 * Extracts a JSON object from raw model output. Different HuggingFace providers
 * return JSON differently — some wrap it in ```json fences, some add a short
 * preamble — so we strip fences and slice from the first `{` to the last `}`.
 */
function extractJsonString(raw: string): string | null {
  let text = raw.trim()

  // Strip markdown code fences (```json ... ``` or ``` ... ```).
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fence) text = fence[1].trim()

  const start = text.indexOf("{")
  const end = text.lastIndexOf("}")
  if (start === -1 || end === -1 || end <= start) return null

  return text.slice(start, end + 1)
}

/** Parse + validate raw model output into a SongAnalysis, or null on failure. */
export function parseAnalysis(raw: string): SongAnalysis | null {
  const jsonStr = extractJsonString(raw)
  if (!jsonStr) return null

  let parsed: unknown
  try {
    parsed = JSON.parse(jsonStr)
  } catch {
    return null
  }

  const result = songAnalysisSchema.safeParse(parsed)
  return result.success ? result.data : null
}
