import Link from "next/link"
import { requireUser } from "@/lib/auth"
import { getMyApplications } from "@/lib/data/jobs"
import { PageHeader } from "@/components/app/page-header"
import { Badge } from "@/components/ui/badge"
import { timeAgo } from "@/lib/format"
import { APPLICATION_STATUS_LABELS } from "@/lib/types"
import { ArrowLeft, ClipboardList } from "lucide-react"

export const dynamic = "force-dynamic"

const STATUS_STYLES: Record<string, string> = {
  submitted: "bg-secondary text-secondary-foreground",
  reviewing: "bg-chart-3/20 text-chart-3",
  shortlisted: "bg-primary/15 text-primary",
  rejected: "bg-destructive/15 text-destructive",
  hired: "bg-primary text-primary-foreground",
}

export default async function ApplicationsPage() {
  const user = await requireUser()
  const applications = await getMyApplications(user.id)

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <Link
        href="/jobs"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to jobs
      </Link>

      <PageHeader title="My applications" description="Track the status of every role you've applied to." />

      {applications.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
          <ClipboardList className="size-10 text-muted-foreground" />
          <p className="font-heading text-lg">No applications yet</p>
          <p className="text-sm text-muted-foreground">Browse the job board and apply to roles that fit.</p>
        </div>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {applications.map((a) => (
            <li key={a.id}>
              <Link
                href={`/jobs/${a.job_id}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <div>
                  <p className="font-medium">{a.job_title}</p>
                  <p className="text-sm text-muted-foreground">
                    {a.company} · Applied {timeAgo(a.created_at)}
                  </p>
                </div>
                <Badge className={STATUS_STYLES[a.status] ?? ""}>
                  {APPLICATION_STATUS_LABELS[a.status]}
                </Badge>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
