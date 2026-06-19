"use client"

import { useTransition } from "react"
import { History, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { deleteAnalysis } from "@/lib/actions/analyses"
import { timeAgo } from "@/lib/format"
import type { SavedAnalysis } from "@/lib/data/analyses"
import { cn } from "@/lib/utils"

export function AnalysisHistory({
  history,
  onSelect,
  activeId,
}: {
  history: SavedAnalysis[]
  onSelect: (a: SavedAnalysis) => void
  activeId: string | null
}) {
  const [isPending, startTransition] = useTransition()

  if (history.length === 0) return null

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <History className="size-4 text-muted-foreground" />
        Recent analyses
      </h3>
      <ul className="mt-3 flex flex-col gap-1">
        {history.map((a) => (
          <li key={a.id}>
            <div
              className={cn(
                "group flex items-center gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-muted",
                activeId === a.id && "bg-muted",
              )}
            >
              <button type="button" onClick={() => onSelect(a)} className="min-w-0 flex-1 text-left">
                <p className="truncate text-sm font-medium">{a.title}</p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                    {a.genre}
                  </Badge>
                  {timeAgo(a.created_at)}
                </p>
              </button>
              <button
                type="button"
                aria-label={`Delete analysis for ${a.title}`}
                disabled={isPending}
                onClick={() => startTransition(() => void deleteAnalysis(a.id))}
                className="shrink-0 rounded-md p-1.5 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
