import Link from "next/link"
import { UserAvatar } from "@/components/shared/user-avatar"
import { timeAgo } from "@/lib/format"
import { cn } from "@/lib/utils"
import type { Conversation } from "@/lib/types"

export function ConversationList({
  conversations,
  activeId,
}: {
  conversations: Conversation[]
  activeId?: string
}) {
  if (conversations.length === 0) {
    return (
      <p className="px-4 py-12 text-center text-sm text-muted-foreground">
        No conversations yet. Visit a profile and hit Message to start one.
      </p>
    )
  }

  return (
    <ul className="flex flex-col">
      {conversations.map((c) => (
        <li key={c.user_id}>
          <Link
            href={`/messages/${c.user_id}`}
            className={cn(
              "flex items-center gap-3 px-4 py-3 transition-colors hover:bg-card",
              activeId === c.user_id && "bg-card",
            )}
          >
            <UserAvatar name={c.name} src={c.avatar_url} className="size-11 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate font-medium">{c.name}</p>
                <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(c.last_at)}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm text-muted-foreground">{c.last_message}</p>
                {c.unread > 0 && (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                    {c.unread}
                  </span>
                )}
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
