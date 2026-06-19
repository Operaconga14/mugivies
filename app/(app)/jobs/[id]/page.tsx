import { notFound } from "next/navigation"
import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { getJob, getJobApplicants } from "@/lib/data/jobs"
import { UserAvatar } from "@/components/shared/user-avatar"
import { ApplyForm } from "@/components/jobs/apply-form"
import { ApplicantList } from "@/components/jobs/applicant-list"
import { Badge } from "@/components/ui/badge"
import { formatPayRange } from "@/lib/format"
import { JOB_TYPE_LABELS } from "@/lib/types"
import { MapPin, Wifi, Briefcase, ArrowLeft, Users } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await getCurrentUser()
  const job = await getJob(id, user?.id ?? null)
  if (!job) notFound()

  const isOwner = user?.id === job.employer_id
  const applicants = isOwner ? await getJobApplicants(job.id, user.id) : []
  const pay = formatPayRange(job.salary_min, job.salary_max, job.currency)

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <Link
        href="/jobs"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to jobs
      </Link>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-bold text-balance sm:text-3xl">
              {job.title}
            </h1>
            <p className="mt-1 text-muted-foreground">{job.company}</p>
          </div>
          <Badge variant="secondary">{JOB_TYPE_LABELS[job.job_type]}</Badge>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4 text-primary" />
            {job.location}
          </span>
          {job.remote && (
            <span className="flex items-center gap-1.5">
              <Wifi className="size-4 text-primary" />
              Remote friendly
            </span>
          )}
          {job.genre && (
            <span className="flex items-center gap-1.5">
              <Briefcase className="size-4 text-primary" />
              {job.genre}
            </span>
          )}
          {pay && <span className="font-medium text-primary">{pay}</span>}
        </div>

        <p className="mt-5 whitespace-pre-wrap leading-relaxed text-pretty">
          {job.description}
        </p>

        <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
          <Link href={`/u/${job.employer_username ?? ""}`} className="flex items-center gap-3">
            <UserAvatar name={job.employer_name ?? "Employer"} src={job.employer_avatar} className="size-10" />
            <div>
              <p className="text-sm font-medium">{job.employer_name}</p>
              <p className="text-xs text-muted-foreground">Posted this role</p>
            </div>
          </Link>
        </div>
      </div>

      <div className="mt-6">
        {isOwner ? (
          <section>
            <h2 className="mb-3 flex items-center gap-2 font-heading text-lg font-semibold">
              <Users className="size-5 text-primary" />
              Applicants ({applicants.length})
            </h2>
            <ApplicantList applicants={applicants} />
          </section>
        ) : user ? (
          <section>
            <h2 className="mb-3 font-heading text-lg font-semibold">Apply for this role</h2>
            <ApplyForm jobId={job.id} alreadyApplied={!!job.viewer_applied} />
          </section>
        ) : (
          <Link href="/login" className="text-sm text-primary hover:underline">
            Log in to apply
          </Link>
        )}
      </div>
    </div>
  )
}
