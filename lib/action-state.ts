import type { z } from "zod"

// Standard shape returned by server actions used with useActionState.
export type ActionState = {
  ok: boolean
  error?: string
  fieldErrors?: Record<string, string[]>
}

export const initialActionState: ActionState = { ok: false }

/** Convert a Zod parse failure into an ActionState with field-level errors. */
export function zodError(error: z.ZodError): ActionState {
  const fieldErrors: Record<string, string[]> = {}
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_"
    ;(fieldErrors[key] ??= []).push(issue.message)
  }
  return { ok: false, error: "Please fix the highlighted fields.", fieldErrors }
}
