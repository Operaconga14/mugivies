"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { query, queryOne } from "@/lib/db"
import { requireUser } from "@/lib/auth"
import { gigSchema } from "@/lib/validation"
import { type ActionState, zodError } from "@/lib/action-state"

export async function createGig(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser()
  const parsed = gigSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    venue_name: formData.get("venue_name"),
    city: formData.get("city"),
    country: formData.get("country"),
    genre: formData.get("genre"),
    event_date: formData.get("event_date"),
    payment_min: formData.get("payment_min") || undefined,
    payment_max: formData.get("payment_max") || undefined,
    currency: formData.get("currency") || "USD",
    capacity: formData.get("capacity") || undefined,
    image_url: formData.get("image_url") || "",
  })
  if (!parsed.success) return zodError(parsed.error)
  const d = parsed.data

  const row = await queryOne<{ id: string }>(
    `INSERT INTO gigs
       (host_id, title, description, venue_name, city, country, genre, event_date,
        payment_min, payment_max, currency, capacity, image_url)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
     RETURNING id`,
    [
      user.id,
      d.title,
      d.description || null,
      d.venue_name || null,
      d.city,
      d.country,
      d.genre,
      d.event_date,
      d.payment_min ?? null,
      d.payment_max ?? null,
      d.currency,
      d.capacity ?? null,
      d.image_url || null,
    ],
  )
  revalidatePath("/gigs")
  redirect(`/gigs/${row!.id}`)
}

export async function toggleRsvp(gigId: string, status: "going" | "interested") {
  const user = await requireUser()
  const existing = await queryOne<{ status: string }>(
    `SELECT status FROM gig_rsvps WHERE gig_id = $1 AND user_id = $2`,
    [gigId, user.id],
  )

  if (existing && existing.status === status) {
    await query(`DELETE FROM gig_rsvps WHERE gig_id = $1 AND user_id = $2`, [
      gigId,
      user.id,
    ])
  } else {
    await query(
      `INSERT INTO gig_rsvps (gig_id, user_id, status) VALUES ($1,$2,$3)
       ON CONFLICT (gig_id, user_id) DO UPDATE SET status = EXCLUDED.status`,
      [gigId, user.id, status],
    )
    const host = await queryOne<{ host_id: string }>(
      `SELECT host_id FROM gigs WHERE id = $1`,
      [gigId],
    )
    if (host && host.host_id !== user.id) {
      await query(
        `INSERT INTO notifications (user_id, actor_id, type, entity_id, body)
         VALUES ($1,$2,'rsvp',$3,$4)`,
        [host.host_id, user.id, gigId, `${user.name} is ${status} to your gig`],
      )
    }
  }
  revalidatePath(`/gigs/${gigId}`)
  revalidatePath("/gigs")
}
