"use client"

import { useTransition } from "react"
import { Check, Star } from "lucide-react"
import { toast } from "sonner"
import { toggleRsvp } from "@/lib/actions/gigs"
import { Button } from "@/components/ui/button"

export function RsvpButton({
  gigId,
  status,
}: {
  gigId: string
  status: string | null
}) {
  const [isPending, startTransition] = useTransition()

  function set(next: "going" | "interested") {
    startTransition(async () => {
      try {
        await toggleRsvp(gigId, next)
      } catch {
        toast.error("Could not update RSVP.")
      }
    })
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={status === "going" ? "default" : "outline"}
        onClick={() => set("going")}
        disabled={isPending}
        className={status === "going" ? "glow-primary" : ""}
      >
        <Check className="size-4" />
        {status === "going" ? "Going" : "I'm going"}
      </Button>
      <Button
        variant={status === "interested" ? "secondary" : "outline"}
        onClick={() => set("interested")}
        disabled={isPending}
      >
        <Star className="size-4" />
        {status === "interested" ? "Interested" : "Interested"}
      </Button>
    </div>
  )
}
