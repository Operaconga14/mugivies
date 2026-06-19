/**
 * Curated HuggingFace models available to MugiAI, served through the
 * HuggingFace router's OpenAI-compatible API. All of these support the
 * JSON-schema structured output MugiAI relies on via at least one inference
 * provider on the router.
 */
export interface MugiModel {
  /** Model id passed to the HuggingFace router (OpenAI-compatible `model`). */
  id: string
  /** Human-friendly name shown in the UI. */
  label: string
  /** Short description of the model's strengths. */
  description: string
  /** Rough speed/size hint for the picker. */
  tier: "Fast" | "Balanced" | "Powerful"
}

export const MUGI_MODELS: MugiModel[] = [
  {
    id: "meta-llama/Llama-3.3-70B-Instruct",
    label: "Llama 3.3 70B",
    description: "Meta's flagship open model. Best overall reasoning and detail.",
    tier: "Powerful",
  },
  {
    id: "Qwen/Qwen2.5-72B-Instruct",
    label: "Qwen 2.5 72B",
    description: "Strong music-theory reasoning with rich, structured detail.",
    tier: "Powerful",
  },
  {
    id: "deepseek-ai/DeepSeek-V3-0324",
    label: "DeepSeek V3",
    description: "Excellent analytical depth for production and arrangement notes.",
    tier: "Powerful",
  },
  {
    id: "Qwen/Qwen2.5-7B-Instruct",
    label: "Qwen 2.5 7B",
    description: "Lightweight and quick — great for fast iterations.",
    tier: "Fast",
  },
  {
    id: "meta-llama/Llama-3.1-8B-Instruct",
    label: "Llama 3.1 8B",
    description: "Fast, reliable, and economical for quick breakdowns.",
    tier: "Fast",
  },
]

export const DEFAULT_MODEL_ID = "meta-llama/Llama-3.3-70B-Instruct"

export function isValidModelId(id: string): boolean {
  return MUGI_MODELS.some((m) => m.id === id)
}

export function resolveModelId(id: string | null | undefined): string {
  return id && isValidModelId(id) ? id : DEFAULT_MODEL_ID
}
