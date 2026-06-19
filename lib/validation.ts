import { z } from "zod"

/**
 * Postgres `uuid` columns accept any 8-4-4-4-12 hex string, but Zod v4's
 * `.uuid()` enforces strict RFC 4122 version/variant bits. We validate against
 * the Postgres-compatible format so any value produced by `gen_random_uuid()`
 * (or used in seeds/tests) is accepted.
 */
export const uuidString = z
  .string()
  .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/, "Invalid ID")

export const profileTypeEnum = z.enum([
  "musician",
  "venue",
  "promoter",
  "fan",
  "employer",
])

export const signupSchema = z.object({
  name: z.string().min(2, "Name is too short").max(120),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(40)
    .regex(/^[a-z0-9_]+$/, "Lowercase letters, numbers and underscores only"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
  profile_type: profileTypeEnum,
})

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
})

export const profileSchema = z.object({
  name: z.string().min(2).max(120),
  headline: z.string().max(160).optional().or(z.literal("")),
  bio: z.string().max(2000).optional().or(z.literal("")),
  city: z.string().max(120).optional().or(z.literal("")),
  country: z.string().max(120).optional().or(z.literal("")),
  website: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  genres: z.array(z.string()).max(12).optional(),
  instruments: z.array(z.string()).max(12).optional(),
  avatar_url: z.string().url().optional().or(z.literal("")),
  banner_url: z.string().url().optional().or(z.literal("")),
})

export const gigSchema = z.object({
  title: z.string().min(3).max(160),
  description: z.string().max(4000).optional().or(z.literal("")),
  venue_name: z.string().max(160).optional().or(z.literal("")),
  city: z.string().min(1).max(120),
  country: z.string().min(1).max(120),
  genre: z.string().min(1).max(60),
  event_date: z.string().min(1, "Pick a date"),
  payment_min: z.coerce.number().int().min(0).optional(),
  payment_max: z.coerce.number().int().min(0).optional(),
  currency: z.string().length(3).default("USD"),
  capacity: z.coerce.number().int().min(0).optional(),
  image_url: z.string().url().optional().or(z.literal("")),
})

export const jobSchema = z.object({
  title: z.string().min(3).max(160),
  company: z.string().min(1).max(160),
  description: z.string().min(10).max(8000),
  location: z.string().min(1).max(160),
  remote: z.boolean().default(false),
  job_type: z.enum(["full_time", "part_time", "contract", "gig", "internship"]),
  genre: z.string().max(60).optional().or(z.literal("")),
  salary_min: z.coerce.number().int().min(0).optional(),
  salary_max: z.coerce.number().int().min(0).optional(),
  currency: z.string().length(3).default("USD"),
})

export const postSchema = z.object({
  content: z.string().min(1, "Say something").max(2000),
  media_url: z.string().url().optional().or(z.literal("")),
  media_type: z.enum(["image", "audio", "video"]).optional(),
})

export const commentSchema = z.object({
  post_id: uuidString,
  content: z.string().min(1).max(1000),
})

export const messageSchema = z.object({
  recipient_id: uuidString,
  content: z.string().min(1).max(2000),
})

export const applicationSchema = z.object({
  job_id: uuidString,
  cover_letter: z.string().max(4000).optional().or(z.literal("")),
})

export type SignupInput = z.infer<typeof signupSchema>
export type LoginInput = z.infer<typeof loginSchema>
