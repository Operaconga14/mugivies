"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { query, queryOne } from "@/lib/db"
import { requireUser } from "@/lib/auth"
import { applicationSchema, jobSchema } from "@/lib/validation"
import { type ActionState, zodError } from "@/lib/action-state"
import type { ApplicationStatus } from "@/lib/types"

export async function createJob(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser()
  const parsed = jobSchema.safeParse({
    title: formData.get("title"),
    company: formData.get("company"),
    description: formData.get("description"),
    location: formData.get("location"),
    remote: formData.get("remote") === "on" || formData.get("remote") === "true",
    job_type: formData.get("job_type"),
    genre: formData.get("genre") || "",
    salary_min: formData.get("salary_min") || undefined,
    salary_max: formData.get("salary_max") || undefined,
    currency: formData.get("currency") || "USD",
  })
  if (!parsed.success) return zodError(parsed.error)
  const d = parsed.data

  const row = await queryOne<{ id: string }>(
    `INSERT INTO jobs
       (employer_id, title, company, description, location, remote, job_type,
        genre, salary_min, salary_max, currency)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING id`,
    [
      user.id,
      d.title,
      d.company,
      d.description,
      d.location,
      d.remote,
      d.job_type,
      d.genre || null,
      d.salary_min ?? null,
      d.salary_max ?? null,
      d.currency,
    ],
  )
  revalidatePath("/jobs")
  redirect(`/jobs/${row!.id}`)
}

export async function applyToJob(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser()
  const parsed = applicationSchema.safeParse({
    job_id: formData.get("job_id"),
    cover_letter: formData.get("cover_letter"),
  })
  if (!parsed.success) return zodError(parsed.error)

  const dupe = await queryOne<{ id: string }>(
    `SELECT id FROM job_applications WHERE job_id = $1 AND applicant_id = $2`,
    [parsed.data.job_id, user.id],
  )
  if (dupe) return { ok: false, error: "You already applied to this job." }

  await query(
    `INSERT INTO job_applications (job_id, applicant_id, cover_letter)
     VALUES ($1,$2,$3)`,
    [parsed.data.job_id, user.id, parsed.data.cover_letter || null],
  )

  const job = await queryOne<{ employer_id: string }>(
    `SELECT employer_id FROM jobs WHERE id = $1`,
    [parsed.data.job_id],
  )
  if (job) {
    await query(
      `INSERT INTO notifications (user_id, actor_id, type, entity_id, body)
       VALUES ($1,$2,'application',$3,$4)`,
      [job.employer_id, user.id, parsed.data.job_id, `${user.name} applied to your job`],
    )
  }

  revalidatePath(`/jobs/${parsed.data.job_id}`)
  revalidatePath("/jobs/applications")
  return { ok: true }
}

export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus,
) {
  const user = await requireUser()
  // Only the employer who owns the job may update status.
  await query(
    `UPDATE job_applications a
        SET status = $1, updated_at = now()
       FROM jobs j
      WHERE a.id = $2 AND a.job_id = j.id AND j.employer_id = $3`,
    [status, applicationId, user.id],
  )
  revalidatePath("/jobs")
}
