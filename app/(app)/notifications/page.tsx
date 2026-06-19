import Link from "next/link"
import { requireUser } from "@/lib/auth"
import { getNotifications } from "@/lib/data/discovery"
import { PageHeader } from "@/components/app/page-header"
import { UserAvatar } from "@/components/shared/user-avatar"
import { MarkNotificationsRead } from "@/components/notifications/mark-read"
import { timeAgo } from "@/lib/format"
import { Heart, MessageCircle, UserPlus, CalendarCheck, Briefcase, Mail } from "lucide-react"
import type { Notification } from "@/lib/types"

export const dynamic = "force-dynamic"

const ICONS: Record<Notification["type"], typeof Heart> = {
  reaction: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  rsvp: CalendarCheck,
  application: Briefcase,
  message: Mail,
}

function notificationHref(n: Notification): string {
  switch (n.type) {
    case "follow":
      return n.actor_username ? `/u/${n.actor_username}` : "/notifications"
    case "message":
      return n.actor_id ? `/messages/${n.actor_id}` : "/messages"
    case "rsvp":
      return n.entity_id ? `/gigs/${n.entity_id}` : "/gigs"
    case "application":
      return n.entity_id ? `/jobs/${n.entity_id}` : "/jobs"
    default:
      return n.entity_id ? `/feed` : "/feed"
  }
}

export default async function NotificationsPage() {
  const user = await requireUser()
  const notifications = await getNotifications(user.id)

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-8">
      <MarkNotificationsRead />
      <PageHeader title="Notifications" />

      {notifications.length === 0 ? (
        <div className="mt-10 text-center text-sm text-muted-foreground">
          You&apos;re all caught up.
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          {notifications.map((n) => {
            const Icon = ICONS[n.type]
            return (
              <Link
                key={n.id}
                href={notificationHref(n)}
                className={`flex items-center gap-3 border-b border-border p-4 last:border-0 transition-colors hover:bg-muted/40 ${
                  n.read_at ? "" : "bg-primary/5"
                }`}
              >
                <div className="relative">
                  <UserAvatar name={n.actor_name ?? "MuGivies"} src={n.actor_avatar ?? null} className="size-10" />
                  <span className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="size-3" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug">
                    {n.actor_name && <span className="font-medium">{n.actor_name} </span>}
                    {n.body}
                  </p>
                  <p className="text-xs text-muted-foreground">{timeAgo(n.created_at)}</p>
                </div>
                {!n.read_at && <span className="size-2 shrink-0 rounded-full bg-primary" />}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
