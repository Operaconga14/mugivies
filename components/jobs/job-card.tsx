import Link from "next/link"
import { MapPin, Briefcase, Wifi } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatPayRange, timeAgo } from "@/lib/format"
import { JOB_TYPE_LABELS } from "@/lib/types"
import type { Job } from "@/lib/types"

export function JobCard({ job }: { job: Job }) {
  const pay = formatPayRange(job.salary_min, job.salary_max, job.currency)

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="line-clamp-1 font-heading text-lg font-semibold group-hover:text-primary">
            {job.title}
          </h3>
          <p className="text-sm text-muted-foreground">{job.company}</p>
        </div>
        <Badge variant="secondary" className="shrink-0">
          {JOB_TYPE_LABELS[job.job_type]}
        </Badge>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <MapPin className="size-4 text-primary" />
          {job.location}
        </span>
        {job.remote && (
          <span className="flex items-center gap-1.5">
            <Wifi className="size-4 text-primary" />
            Remote
          </span>
        )}
        {job.genre && (
          <span className="flex items-center gap-1.5">
            <Briefcase className="size-4 text-primary" />
            {job.genre}
          </span>
        )}
      </div>

      <div className="mt-1 flex items-center justify-between border-t border-border pt-3">
        {pay ? (
          <span className="text-sm font-medium text-primary">{pay}</span>
        ) : (
          <span className="text-sm text-muted-foreground">Competitive</span>
        )}
        <span className="text-xs text-muted-foreground">{timeAgo(job.created_at)}</span>
      </div>
    </Link>
  )
}
