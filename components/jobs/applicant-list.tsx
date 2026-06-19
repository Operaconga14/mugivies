"use client"

import { useTransition } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { updateApplicationStatus } from "@/lib/actions/jobs"
import { UserAvatar } from "@/components/shared/user-avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { timeAgo } from "@/lib/format"
import {
  APPLICATION_STATUS_LABELS,
  type ApplicationStatus,
  type JobApplication,
} from "@/lib/types"

export function ApplicantList({ applicants }: { applicants: JobApplication[] }) {
  const [isPending, startTransition] = useTransition()

  function setStatus(id: string, status: ApplicationStatus) {
    startTransition(async () => {
      try {
        await updateApplicationStatus(id, status)
        toast.success("Status updated")
      } catch {
        toast.error("Could not update status")
      }
    })
  }

  if (applicants.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
        No applications yet.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {applicants.map((a) => (
        <li key={a.id} className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-start justify-between gap-3">
            <Link href={`/u/${a.applicant_username}`} className="flex items-center gap-3">
              <UserAvatar name={a.applicant_name ?? "Applicant"} src={a.applicant_avatar} className="size-9" />
              <div>
                <p className="text-sm font-medium">{a.applicant_name}</p>
                <p className="text-xs text-muted-foreground">{timeAgo(a.created_at)}</p>
              </div>
            </Link>
            <Select
              value={a.status}
              onValueChange={(v) => v && setStatus(a.id, v as ApplicationStatus)}
              disabled={isPending}
            >
              <SelectTrigger size="sm" className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(APPLICATION_STATUS_LABELS) as ApplicationStatus[]).map((s) => (
                  <SelectItem key={s} value={s}>
                    {APPLICATION_STATUS_LABELS[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {a.cover_letter && (
            <p className="mt-3 whitespace-pre-wrap rounded-lg bg-secondary/50 p-3 text-sm text-muted-foreground">
              {a.cover_letter}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}
