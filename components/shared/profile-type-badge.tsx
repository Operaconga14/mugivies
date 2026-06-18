import { Mic2, Building2, Megaphone, Heart, Briefcase } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { PROFILE_TYPE_LABELS, type ProfileType } from "@/lib/types"
import { cn } from "@/lib/utils"

const CONFIG: Record<ProfileType, { icon: typeof Mic2; className: string }> = {
  musician: { icon: Mic2, className: "border-primary/40 text-primary" },
  venue: { icon: Building2, className: "border-chart-3/40 text-chart-3" },
  promoter: { icon: Megaphone, className: "border-accent/40 text-accent" },
  fan: { icon: Heart, className: "border-chart-4/40 text-chart-4" },
  employer: { icon: Briefcase, className: "border-chart-5/40 text-chart-5" },
}

export function ProfileTypeBadge({
  type,
  className,
}: {
  type: ProfileType
  className?: string
}) {
  const { icon: Icon, className: tone } = CONFIG[type]
  return (
    <Badge
      variant="outline"
      className={cn("gap-1 bg-transparent font-medium", tone, className)}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {PROFILE_TYPE_LABELS[type]}
    </Badge>
  )
}
