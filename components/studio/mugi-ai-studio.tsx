"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { experimental_useObject as useObject } from "@ai-sdk/react"
import { Sparkles, Loader2, Square, Wand2, Settings2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { AnalysisReport } from "@/components/studio/analysis-report"
import { AnalysisHistory } from "@/components/studio/analysis-history"
import { saveAnalysis } from "@/lib/actions/analyses"
import {
  songAnalysisSchema,
  GENRE_PRESETS,
  MOOD_PRESETS,
  type PartialSongAnalysis,
} from "@/lib/mugi-ai/schema"
import { MUGI_MODELS } from "@/lib/mugi-ai/models"
import type { MugiSettings } from "@/lib/mugi-ai/settings"
import type { SavedAnalysis } from "@/lib/data/analyses"
import { cn } from "@/lib/utils"

export function MugiAiStudio({
  history,
  settings,
}: {
  history: SavedAnalysis[]
  settings: MugiSettings
}) {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [genre, setGenre] = useState(settings.default_genre ?? "")
  const [mood, setMood] = useState("")
  const [description, setDescription] = useState("")
  const [viewing, setViewing] = useState<PartialSongAnalysis | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)

  const activeModel = MUGI_MODELS.find((m) => m.id === settings.default_model)

  const { object, submit, isLoading, stop, error } = useObject({
    api: "/api/mugi-ai",
    schema: songAnalysisSchema,
    onFinish({ object, error }) {
      if (error || !object) {
        toast.error("MugiAI couldn't complete the analysis. Please try a different model in Settings or try again.")
        return
      }
      saveAnalysis({ title, genre, mood, description, analysis: object })
        .then((res) => {
          if (res.ok) {
            toast.success("Analysis saved to your history.")
            router.refresh()
          }
        })
        .catch(() => {})
    },
  })

  function handleGenerate() {
    if (!title.trim() || !genre.trim()) {
      toast.error("Add a song title and genre to begin.")
      return
    }
    setViewing(null)
    setActiveId(null)
    submit({ title: title.trim(), genre: genre.trim(), mood: mood.trim(), description: description.trim() })
  }

  function handleNew() {
    if (isLoading) stop()
    setViewing(null)
    setActiveId(null)
    setTitle("")
    setMood("")
    setDescription("")
    setGenre(settings.default_genre ?? "")
  }

  // What to show in the report panel: a saved/selected report, or the live stream.
  const shown: PartialSongAnalysis | null = viewing ?? (object as PartialSongAnalysis) ?? null
  const showReport = isLoading || shown

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      {/* History sidebar */}
      <div className="order-2 lg:order-1">
        <AnalysisHistory
          history={history}
          activeId={activeId}
          onNew={handleNew}
          onSelect={(a) => {
            setViewing(a.analysis)
            setActiveId(a.id)
          }}
        />
      </div>

      {/* Composer + report */}
      <div className="order-1 grid min-w-0 gap-6 lg:order-2 xl:grid-cols-[360px_1fr]">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground glow-primary">
                <Wand2 className="size-5" />
              </span>
              <div>
                <h2 className="font-heading text-lg font-bold leading-none">MugiAI Analysis</h2>
                <p className="text-xs text-muted-foreground">Music theory & production report</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              render={<Link href="/studio/settings" />}
              nativeButton={false}
              aria-label="MugiAI settings"
            >
              <Settings2 className="size-5" />
            </Button>
          </div>

          <Link
            href="/studio/settings"
            className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Model:
            <Badge variant="secondary" className="font-medium">
              {activeModel?.label ?? "Default"}
            </Badge>
          </Link>

          <div className="mt-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="title">Song title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Rise Up"
                maxLength={120}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="genre">Genre</Label>
              <Input
                id="genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                placeholder="e.g. Afrobeats"
                maxLength={60}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {GENRE_PRESETS.map((g) => (
                  <button key={g} type="button" onClick={() => setGenre(g)}>
                    <Badge
                      variant={genre === g ? "default" : "secondary"}
                      className={cn("cursor-pointer transition-colors", genre !== g && "hover:bg-muted")}
                    >
                      {g}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="mood">Mood (optional)</Label>
              <Input
                id="mood"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="e.g. Uplifting and energetic"
                maxLength={120}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {MOOD_PRESETS.map((m) => (
                  <button key={m} type="button" onClick={() => setMood(m)}>
                    <Badge
                      variant={mood === m ? "default" : "secondary"}
                      className={cn("cursor-pointer transition-colors", mood !== m && "hover:bg-muted")}
                    >
                      {m}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="description">Concept / lyrics (optional)</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the song idea, theme, or paste a few lyrics for a sharper analysis."
                rows={4}
                maxLength={1000}
              />
            </div>

            {isLoading ? (
              <Button type="button" variant="outline" onClick={() => stop()}>
                <Square className="size-4" />
                Stop
              </Button>
            ) : (
              <Button type="button" onClick={handleGenerate} className="glow-primary">
                <Sparkles className="size-4" />
                Generate analysis
              </Button>
            )}

            {error && (
              <p className="text-sm text-destructive">
                MugiAI couldn&apos;t run. Try a different model in Settings, then try again.
              </p>
            )}
          </div>
        </div>

        {/* Report panel */}
        <div className="min-w-0">
          {showReport ? (
            <>
              {isLoading && (
                <div className="mb-4 flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-primary">
                  <Loader2 className="size-4 animate-spin" />
                  MugiAI is analyzing your song…
                </div>
              )}
              {shown ? (
                <AnalysisReport analysis={shown} />
              ) : (
                <div className="h-64 animate-pulse rounded-xl border border-border bg-muted/30" />
              )}
            </>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="grid min-h-[60vh] place-items-center rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
      <div className="max-w-sm">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Sparkles className="size-7" />
        </span>
        <h3 className="mt-4 font-heading text-xl font-bold">Your analysis appears here</h3>
        <p className="mt-2 text-pretty text-sm text-muted-foreground">
          Enter a song title and genre, then let MugiAI break down the key, tempo, chords, arrangement, and
          production approach — explained simply, for every level of musician.
        </p>
      </div>
    </div>
  )
}
