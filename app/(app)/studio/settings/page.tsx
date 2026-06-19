import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { requireUser } from "@/lib/auth"
import { getMugiSettings } from "@/lib/data/mugi-settings"
import { PageHeader } from "@/components/app/page-header"
import { SettingsForm } from "@/components/studio/settings-form"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "MugiAI Settings · MuGivies",
  description: "Personalize how MugiAI analyzes your songs.",
}

export default async function MugiSettingsPage() {
  const user = await requireUser()
  const settings = await getMugiSettings(user.id)

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <Button
        variant="ghost"
        size="sm"
        render={<Link href="/studio" />}
        nativeButton={false}
        className="mb-2 -ml-2 text-muted-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Studio
      </Button>
      <PageHeader
        title="MugiAI Settings"
        description="Make MugiAI personal — set your expertise level, tone, focus, default genre, and the model that powers your analyses."
      />
      <div className="mt-6">
        <SettingsForm settings={settings} />
      </div>
    </div>
  )
}
