"use client"

import { useActionState, useEffect } from "react"
import { CheckCircle2 } from "lucide-react"
import { toast } from "sonner"
import { applyToJob } from "@/lib/actions/jobs"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ApplyForm({
  jobId,
  alreadyApplied,
}: {
  jobId: string
  alreadyApplied: boolean
}) {
  const [state, formAction, pending] = useActionState(applyToJob, { ok: false })

  useEffect(() => {
    if (state.ok) toast.success("Application submitted!")
    else if (state.error) toast.error(state.error)
  }, [state])

  if (alreadyApplied || state.ok) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm text-primary">
        <CheckCircle2 className="size-5" />
        You&apos;ve applied to this role. The employer will be in touch.
      </div>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <input type="hidden" name="job_id" value={jobId} />
      <div>
        <Label htmlFor="cover_letter">Cover note</Label>
        <Textarea
          id="cover_letter"
          name="cover_letter"
          placeholder="Tell the employer why you're a great fit…"
          className="min-h-28"
        />
      </div>
      <Button type="submit" className="glow-primary" disabled={pending}>
        {pending ? "Submitting…" : "Apply now"}
      </Button>
    </form>
  )
}
