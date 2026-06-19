"use client"

import { useOptimistic, useTransition } from "react"
import { Flame, Heart, Sparkles, PartyPopper } from "lucide-react"
import { toggleReaction } from "@/lib/actions/posts"
import { cn } from "@/lib/utils"
import type { ReactionType } from "@/lib/types"

const REACTIONS: { type: ReactionType; icon: typeof Flame; label: string }[] = [
  { type: "fire", icon: Flame, label: "Fire" },
  { type: "love", icon: Heart, label: "Love" },
  { type: "wow", icon: Sparkles, label: "Wow" },
  { type: "clap", icon: PartyPopper, label: "Clap" },
]

export function ReactionBar({
  postId,
  count,
  viewerReacted,
}: {
  postId: string
  count: number
  viewerReacted: ReactionType | null
}) {
  const [, startTransition] = useTransition()
  const [optimistic, setOptimistic] = useOptimistic(
    { count, reacted: viewerReacted },
    (state, next: ReactionType) => {
      if (state.reacted === next) {
        return { count: state.count - 1, reacted: null }
      }
      return {
        count: state.reacted ? state.count : state.count + 1,
        reacted: next,
      }
    },
  )

  function react(type: ReactionType) {
    startTransition(async () => {
      setOptimistic(type)
      await toggleReaction(postId, type)
    })
  }

  return (
    <div className="flex items-center gap-1">
      {REACTIONS.map((r) => {
        const active = optimistic.reacted === r.type
        return (
          <button
            key={r.type}
            type="button"
            onClick={() => react(r.type)}
            aria-label={r.label}
            aria-pressed={active}
            className={cn(
              "grid size-8 place-items-center rounded-full transition-colors",
              active
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <r.icon className={cn("size-4", active && "fill-current")} />
          </button>
        )
      })}
      <span className="ml-1 text-sm tabular-nums text-muted-foreground">
        {optimistic.count}
      </span>
    </div>
  )
}
