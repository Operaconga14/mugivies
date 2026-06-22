"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Check, Loader2, Save } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { saveMugiSettings } from "@/lib/actions/mugi-settings"
import {
  EXPERTISE_OPTIONS,
  TONE_OPTIONS,
  FOCUS_OPTIONS,
  type MugiSettings,
  type ExpertiseLevel,
  type ResponseTone,
  type MugiFocus,
} from "@/lib/mugi-ai/settings"
import { MUGI_MODELS } from "@/lib/mugi-ai/models"
import { GENRE_PRESETS } from "@/lib/mugi-ai/schema"
import { cn } from "@/lib/utils"

function OptionGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: T; label: string; hint: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const active = o.value === value
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => onChange(o.value)}
              aria-pressed={active}
              className={cn(
                "flex flex-col items-start gap-0.5 rounded-xl border p-3 text-left transition-colors",
                active
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:bg-muted",
              )}
            >
              <span className="flex w-full items-center justify-between text-sm font-semibold">
                {o.label}
                {active && <Check className="size-4 text-primary" />}
              </span>
              <span className="text-xs text-muted-foreground">{o.hint}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function SettingsForm({ settings }: { settings: MugiSettings }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [expertise, setExpertise] = useState<ExpertiseLevel>(settings.expertise_level)
  const [tone, setTone] = useState<ResponseTone>(settings.response_tone)
  const [focus, setFocus] = useState<MugiFocus>(settings.focus)
  const [genre, setGenre] = useState(settings.default_genre ?? "")
  const [model, setModel] = useState(settings.default_model)

  function handleSave() {
    startTransition(async () => {
      const res = await saveMugiSettings({
        expertise_level: expertise,
        response_tone: tone,
        focus,
        default_genre: genre.trim(),
        default_model: model,
      })
      if (res.ok) {
        toast.success("MugiAI settings saved.")
        router.refresh()
      } else {
        toast.error(res.error ?? "Couldn't save settings.")
      }
    })
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="font-heading text-lg font-bold">Personalization</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tailor how MugiAI talks to you and what it focuses on.
        </p>
        <div className="mt-5 flex flex-col gap-6">
          <OptionGroup label="Expertise level" options={EXPERTISE_OPTIONS} value={expertise} onChange={setExpertise} />
          <OptionGroup label="Response tone" options={TONE_OPTIONS} value={tone} onChange={setTone} />
          <OptionGroup label="Analysis focus" options={FOCUS_OPTIONS} value={focus} onChange={setFocus} />

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="default-genre">Default genre (optional)</Label>
            <Input
              id="default-genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="e.g. Afrobeats"
              maxLength={60}
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {GENRE_PRESETS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenre(g)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs transition-colors",
                    genre === g
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:bg-muted",
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">This genre is pre-filled when you open the Studio.</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="font-heading text-lg font-bold">Model</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose which open model from the HuggingFace library powers your analyses.
        </p>
        <div className="mt-5 flex flex-col gap-1.5">
          <Label htmlFor="model">Default model</Label>
          <Select value={model} onValueChange={(v) => setModel(v ?? model)}>
            <SelectTrigger id="model" className="w-full">
              <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent>
              {MUGI_MODELS.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.label} · {m.tier}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            {MUGI_MODELS.find((m) => m.id === model)?.description}
          </p>
        </div>
      </section>

      <div className="flex justify-end">
        <Button type="button" onClick={handleSave} disabled={isPending} className="glow-primary">
          {isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          Save settings
        </Button>
      </div>
    </div>
  )
}
