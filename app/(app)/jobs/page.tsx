import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { getJobs, type JobFilters } from "@/lib/data/jobs"
import { PageHeader } from "@/components/app/page-header"
import { JobCard } from "@/components/jobs/job-card"
import { JobFilters as JobFiltersBar } from "@/components/jobs/job-filters"
import { CreateJobDialog } from "@/components/jobs/create-job-dialog"
import { Button } from "@/components/ui/button"
import { Briefcase, ClipboardList } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; job_type?: string; remote?: string }>
}) {
  const user = await getCurrentUser()
  const sp = await searchParams

  const filters: JobFilters = {
    q: sp.q,
    job_type: sp.job_type,
    remote: sp.remote === "1",
  }

  const jobs = await getJobs(user?.id ?? null, filters)

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6">
      <PageHeader
        title="Job board"
        description="Full-time roles, contracts, and gigs across the music industry."
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" render={<Link href="/jobs/applications" />} nativeButton={false}>
              <ClipboardList className="size-4" />
              My applications
            </Button>
            <CreateJobDialog />
          </div>
        }
      />

      <div className="mt-6">
        <JobFiltersBar />
      </div>

      {jobs.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
          <Briefcase className="size-10 text-muted-foreground" />
          <p className="font-heading text-lg">No open roles match your search</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Adjust your filters or post the first opening for the community.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}
