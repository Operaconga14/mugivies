// Shared domain types. These mirror the SQL schema in scripts/001-setup-schema.sql.

export type ProfileType = "musician" | "venue" | "promoter" | "fan" | "employer"

export interface User {
  id: string
  email: string
  username: string
  name: string
  profile_type: ProfileType
  avatar_url: string | null
  created_at: string
}

export interface Profile {
  user_id: string
  headline: string | null
  bio: string | null
  city: string | null
  country: string | null
  website: string | null
  genres: string[]
  instruments: string[]
  socials: Record<string, string>
  banner_url: string | null
  gallery: { url: string; type: "image" | "audio" | "video"; caption?: string }[]
}

export type GigStatus = "open" | "booked" | "cancelled" | "completed"

export interface Gig {
  id: string
  host_id: string
  title: string
  description: string | null
  venue_name: string | null
  city: string
  country: string
  genre: string
  event_date: string
  payment_min: number | null
  payment_max: number | null
  currency: string
  capacity: number | null
  image_url: string | null
  status: GigStatus
  created_at: string
  // joined
  host_name?: string
  host_username?: string
  host_avatar?: string | null
  rsvp_count?: number
  viewer_rsvp?: string | null
}

export type JobType = "full_time" | "part_time" | "contract" | "gig" | "internship"

export interface Job {
  id: string
  employer_id: string
  title: string
  company: string
  description: string
  location: string
  remote: boolean
  job_type: JobType
  genre: string | null
  salary_min: number | null
  salary_max: number | null
  currency: string
  status: "open" | "closed"
  created_at: string
  employer_name?: string
  employer_username?: string
  employer_avatar?: string | null
  application_count?: number
  viewer_applied?: boolean
}

export type ApplicationStatus =
  | "submitted"
  | "reviewing"
  | "shortlisted"
  | "rejected"
  | "hired"

export interface JobApplication {
  id: string
  job_id: string
  applicant_id: string
  cover_letter: string | null
  status: ApplicationStatus
  created_at: string
  applicant_name?: string
  applicant_username?: string
  applicant_avatar?: string | null
  job_title?: string
  company?: string
}

export type ReactionType = "fire" | "love" | "wow" | "clap"
export type MediaType = "image" | "audio" | "video"

export interface Post {
  id: string
  author_id: string
  content: string
  media_url: string | null
  media_type: MediaType | null
  created_at: string
  author_name: string
  author_username: string
  author_avatar: string | null
  author_type: ProfileType
  reaction_count: number
  comment_count: number
  viewer_reacted: ReactionType | null
}

export interface Comment {
  id: string
  post_id: string
  author_id: string
  content: string
  created_at: string
  author_name: string
  author_username: string
  author_avatar: string | null
}

export interface Conversation {
  user_id: string
  name: string
  username: string
  avatar_url: string | null
  last_message: string
  last_at: string
  unread: number
}

export interface Message {
  id: string
  sender_id: string
  recipient_id: string
  content: string
  read_at: string | null
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  actor_id: string | null
  type: "follow" | "reaction" | "comment" | "rsvp" | "application" | "message"
  entity_id: string | null
  body: string | null
  read_at: string | null
  created_at: string
  actor_name?: string
  actor_username?: string
  actor_avatar?: string | null
}

export const PROFILE_TYPES: ProfileType[] = [
  "musician",
  "venue",
  "promoter",
  "fan",
  "employer",
]

export const PROFILE_TYPE_LABELS: Record<ProfileType, string> = {
  musician: "Musician",
  venue: "Venue",
  promoter: "Promoter",
  fan: "Fan",
  employer: "Employer",
}

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  full_time: "Full-time",
  part_time: "Part-time",
  contract: "Contract",
  gig: "Gig",
  internship: "Internship",
}

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  submitted: "Submitted",
  reviewing: "Reviewing",
  shortlisted: "Shortlisted",
  rejected: "Not selected",
  hired: "Hired",
}

export const GENRES = [
  "Hip-Hop",
  "R&B",
  "Pop",
  "Rock",
  "Indie",
  "Electronic",
  "House",
  "Techno",
  "Afrobeats",
  "Jazz",
  "Soul",
  "Reggae",
  "Latin",
  "Classical",
  "Country",
  "Metal",
] as const
