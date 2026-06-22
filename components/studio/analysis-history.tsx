"use client"

import { useTransition } from "react"
import { History, Plus, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { deleteAnalysis } from "@/lib/actions/analyses"
import { timeAgo } from "@/lib/format"
import type { SavedAnalysis } from "@/lib/data/analyses"
import { cn } from "@/lib/utils"

export function AnalysisHistory({
  history,
  onSelect,
  onNew,
  activeId,
}: {
  history: SavedAnalysis[]
  onSelect: (a: SavedAnalysis) => void
  onNew: () => void
  activeId: string | null
}) {
  const [isPending, startTransition] = useTransition()

  return (
    <aside className="flex flex-col rounded-2xl border border-border bg-card lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]">
      <div className="flex items-center justify-between gap-2 border-b border-border p-4">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <History className="size-4 text-muted-foreground" />
          History
        </h3>
        <Button variant="outline" size="sm" onClick={onNew}>
          <Plus className="size-4" />
          New
        </Button>
      </div>

      {history.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <p className="text-sm text-muted-foreground text-pretty">
            Your saved analyses will appear here. Generate your first report to get started.
          </p>
        </div>
      ) : (
        <ul className="flex flex-1 flex-col gap-1 overflow-y-auto p-2">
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
                  <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                      {a.genre}
                    </Badge>
                    {timeAgo(a.created_at)}
                  </span>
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
      )}
    </aside>
  )
}
