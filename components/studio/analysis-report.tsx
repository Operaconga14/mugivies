import {
  KeyRound,
  Clock,
  Gauge,
  Heart,
  Mic2,
  Guitar,
  Music2,
  ListMusic,
  Users,
  Radio,
  SlidersHorizontal,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { PartialSongAnalysis } from "@/lib/mugi-ai/schema"
import { cn } from "@/lib/utils"

function Section({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: React.ElementType
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Card className={cn("border-border bg-card", className)}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-sm leading-relaxed text-muted-foreground">{children}</CardContent>
    </Card>
  )
}

function Field({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null
  return (
    <div className="flex flex-col gap-0.5 py-1.5">
      <span className="text-xs font-semibold uppercase tracking-wide text-foreground/70">{label}</span>
      <span className="text-sm text-muted-foreground">{value}</span>
    </div>
  )
}

function Stat({ label, value }: { label: string; value?: string | number }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-4 text-center">
      <p className="font-heading text-2xl font-bold text-primary">{value ?? "—"}</p>
      <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
    </div>
  )
}

export function AnalysisReport({ analysis }: { analysis: PartialSongAnalysis }) {
  const a = analysis ?? {}

  return (
    <div className="flex flex-col gap-4">
      {a.summary && (
        <p className="text-pretty rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-relaxed text-foreground">
          {a.summary}
        </p>
      )}

      {/* Top stat row */}
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Key" value={a.keySignature?.primaryKey} />
        <Stat label="Time" value={a.timeSignature?.signature} />
        <Stat label="Tempo" value={a.tempo?.bpm ? `${a.tempo.bpm}` : undefined} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Section icon={KeyRound} title="Key Signature">
          <Field label="Primary Key" value={a.keySignature?.primaryKey} />
          {a.keySignature?.alternativeKeys && a.keySignature.alternativeKeys.length > 0 && (
            <div className="flex flex-wrap gap-1.5 py-1.5">
              {a.keySignature.alternativeKeys.filter(Boolean).map((k, i) => (
                <Badge key={i} variant="secondary">
                  {k}
                </Badge>
              ))}
            </div>
          )}
          <Field label="Why it fits" value={a.keySignature?.reasoning} />
        </Section>

        <Section icon={Clock} title="Time Signature">
          <Field label="Signature" value={a.timeSignature?.signature} />
          <Field label="Groove & feel" value={a.timeSignature?.explanation} />
        </Section>

        <Section icon={Gauge} title="Tempo">
          <div className="flex flex-wrap items-center gap-2 pb-2">
            {a.tempo?.range && <Badge>{a.tempo.range}</Badge>}
            {a.tempo?.classification && <Badge variant="secondary">{a.tempo.classification}</Badge>}
          </div>
          <Field label="Why this tempo" value={a.tempo?.explanation} />
        </Section>

        <Section icon={Heart} title="Tone & Mood">
          {a.toneMood?.emotionalTones && a.toneMood.emotionalTones.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pb-2">
              {a.toneMood.emotionalTones.filter(Boolean).map((t, i) => (
                <Badge key={i} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
          )}
          <Field label="Energy" value={a.toneMood?.energyLevel} />
          <Field label="Listener experience" value={a.toneMood?.listenerExperience} />
        </Section>
      </div>

      <Section icon={Mic2} title="Vocal Style Suggestions">
        <div className="grid gap-x-6 sm:grid-cols-2">
          <Field label="Male vocal" value={a.vocalStyle?.maleStyle} />
          <Field label="Female vocal" value={a.vocalStyle?.femaleStyle} />
          <Field label="Group vocals" value={a.vocalStyle?.groupVocals} />
          <Field label="Harmonies" value={a.vocalStyle?.harmonyOpportunities} />
          <Field label="Ad-libs" value={a.vocalStyle?.adLibs} />
          <Field label="Call & response" value={a.vocalStyle?.callAndResponse} />
        </div>
      </Section>

      <div className="grid gap-4 md:grid-cols-2">
        <Section icon={Guitar} title="Instrument Recommendations">
          <ul className="flex flex-col gap-2">
            {(a.instruments ?? []).map((inst, i) =>
              inst?.name ? (
                <li key={i} className="flex flex-col gap-0.5 border-b border-border pb-2 last:border-0 last:pb-0">
                  <span className="text-sm font-medium text-foreground">{inst.name}</span>
                  {inst.role && <span className="text-xs text-muted-foreground">{inst.role}</span>}
                </li>
              ) : null,
            )}
          </ul>
        </Section>

        <Section icon={Music2} title="Chord Progressions">
          <ul className="flex flex-col gap-3">
            {(a.chordProgressions ?? []).map((c, i) =>
              c?.chords || c?.numerals ? (
                <li key={i} className="rounded-lg border border-border bg-muted/30 p-3">
                  {c.chords && <p className="font-heading text-base font-semibold text-primary">{c.chords}</p>}
                  {c.numerals && <p className="text-xs uppercase tracking-wide text-muted-foreground">{c.numerals}</p>}
                  {c.description && <p className="mt-1 text-xs text-muted-foreground">{c.description}</p>}
                </li>
              ) : null,
            )}
          </ul>
        </Section>
      </div>

      <Section icon={ListMusic} title="Song Structure">
        <ol className="flex flex-col gap-2">
          {(a.songStructure ?? []).map((s, i) =>
            s?.section ? (
              <li key={i} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <div>
                  <span className="text-sm font-medium text-foreground">{s.section}</span>
                  {s.purpose && <p className="text-xs text-muted-foreground">{s.purpose}</p>}
                </div>
              </li>
            ) : null,
          )}
        </ol>
      </Section>

      <div className="grid gap-4 md:grid-cols-2">
        <Section icon={Users} title="Audience Analysis">
          <Field label="Target audience" value={a.audience?.targetAudience} />
          {a.audience?.platforms && a.audience.platforms.length > 0 && (
            <div className="flex flex-wrap gap-1.5 py-1.5">
              {a.audience.platforms.filter(Boolean).map((p, i) => (
                <Badge key={i} variant="secondary">
                  {p}
                </Badge>
              ))}
            </div>
          )}
          <Field label="Playlist fit" value={a.audience?.playlistFit} />
          <Field label="Commercial appeal" value={a.audience?.commercialAppeal} />
        </Section>

        <Section icon={Radio} title="Performance Notes">
          <Field label="Live style" value={a.performanceNotes?.livePerformanceStyle} />
          <Field label="Band arrangement" value={a.performanceNotes?.bandArrangement} />
          <Field label="Acoustic version" value={a.performanceNotes?.acousticVersion} />
          <Field label="Studio approach" value={a.performanceNotes?.studioApproach} />
        </Section>
      </div>

      <Section icon={SlidersHorizontal} title="Producer Notes">
        <div className="grid gap-x-6 sm:grid-cols-2">
          <Field label="Mixing" value={a.producerNotes?.mixing} />
          <Field label="Mastering" value={a.producerNotes?.mastering} />
          <Field label="Vocal processing" value={a.producerNotes?.vocalProcessing} />
          <Field label="Reverb" value={a.producerNotes?.reverbUsage} />
          <Field label="Stereo imaging" value={a.producerNotes?.stereoImaging} />
          <Field label="Dynamic range" value={a.producerNotes?.dynamicRange} />
        </div>
      </Section>
    </div>
  )
}
