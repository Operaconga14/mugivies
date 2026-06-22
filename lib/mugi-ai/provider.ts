import "server-only"
import { createOpenAICompatible } from "@ai-sdk/openai-compatible"

/**
 * HuggingFace router exposes an OpenAI-compatible endpoint that proxies to the
 * best available inference provider for a given model. Authenticated with a
 * HuggingFace access token (HF_TOKEN).
 *
 * https://huggingface.co/docs/inference-providers/index
 */
export const huggingface = createOpenAICompatible({
  name: "huggingface",
  baseURL: "https://router.huggingface.co/v1",
  apiKey: process.env.HF_TOKEN,
})

export function hasHuggingFaceToken(): boolean {
  return Boolean(process.env.HF_TOKEN)
}
