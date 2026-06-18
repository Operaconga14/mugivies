import "server-only"
import { query, queryOne } from "@/lib/db"
import type { Job, JobApplication } from "@/lib/types"

const JOB_SELECT = `
  SELECT j.id, j.employer_id, j.title, j.company, j.description, j.location,
         j.remote, j.job_type, j.genre, j.salary_min, j.salary_max, j.currency,
         j.status, j.created_at,
         u.name AS employer_name, u.username AS employer_username, u.avatar_url AS employer_avatar,
         (SELECT count(*)::int FROM job_applications a WHERE a.job_id = j.id) AS application_count,
         EXISTS(SELECT 1 FROM job_applications a2 WHERE a2.job_id = j.id AND a2.applicant_id = $1) AS viewer_applied
    FROM jobs j
    JOIN users u ON u.id = j.employer_id
`

export interface JobFilters {
  q?: string
  job_type?: string
  remote?: boolean
}

export async function getJobs(
  viewerId: string | null,
  filters: JobFilters = {},
): Promise<Job[]> {
  const where: string[] = [`j.status = 'open'`]
  const params: unknown[] = [viewerId]

  if (filters.q) {
    params.push(`%${filters.q}%`)
    where.push(`(j.title ILIKE $${params.length} OR j.company ILIKE $${params.length})`)
  }
  if (filters.job_type) {
    params.push(filters.job_type)
    where.push(`j.job_type = $${params.length}`)
  }
  if (filters.remote) {
    where.push(`j.remote = true`)
  }

  return query<Job>(
    `${JOB_SELECT} WHERE ${where.join(" AND ")} ORDER BY j.created_at DESC LIMIT 60`,
    params,
  )
}

export async function getJob(id: string, viewerId: string | null): Promise<Job | null> {
  return queryOne<Job>(`${JOB_SELECT} WHERE j.id = $2`, [viewerId, id])
}

/** Applications submitted by a user (their tracker). */
export async function getMyApplications(applicantId: string): Promise<JobApplication[]> {
  return query<JobApplication>(
    `SELECT a.id, a.job_id, a.applicant_id, a.cover_letter, a.status, a.created_at,
            j.title AS job_title, j.company
       FROM job_applications a
       JOIN jobs j ON j.id = a.job_id
      WHERE a.applicant_id = $1
      ORDER BY a.created_at DESC`,
    [applicantId],
  )
}

/** Applications received for a job (employer view). */
export async function getJobApplicants(
  jobId: string,
  employerId: string,
): Promise<JobApplication[]> {
  return query<JobApplication>(
    `SELECT a.id, a.job_id, a.applicant_id, a.cover_letter, a.status, a.created_at,
            u.name AS applicant_name, u.username AS applicant_username, u.avatar_url AS applicant_avatar
       FROM job_applications a
       JOIN jobs j ON j.id = a.job_id
       JOIN users u ON u.id = a.applicant_id
      WHERE a.job_id = $1 AND j.employer_id = $2
      ORDER BY a.created_at DESC`,
    [jobId, employerId],
  )
}
