import type { Metadata } from "next"
import { requireUser } from "@/lib/auth"
import { getUserAnalyses } from "@/lib/data/analyses"
import { getMugiSettings } from "@/lib/data/mugi-settings"
import { PageHeader } from "@/components/app/page-header"
import { MugiAiStudio } from "@/components/studio/mugi-ai-studio"

export const metadata: Metadata = {
  title: "MugiAI Studio · MuGivies",
  description: "AI music theory & production analysis for your songs.",
}

export default async function StudioPage() {
  const user = await requireUser()
  const [history, settings] = await Promise.all([getUserAnalyses(user.id), getMugiSettings(user.id)])

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <PageHeader
        title="MugiAI Studio"
        description="Get a full music-theory and production breakdown for any song concept — key, tempo, chords, arrangement, and producer notes, explained simply."
      />
      <div className="mt-6">
        <MugiAiStudio history={history} settings={settings} />
      </div>
    </div>
  )
}
