"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Plus } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { NAV_LINKS } from "@/components/app/nav-links"
import { UserAvatar } from "@/components/shared/user-avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { User } from "@/lib/types"
import { PROFILE_TYPE_LABELS } from "@/lib/types"

export function Sidebar({ user, unread }: { user: User; unread: number }) {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-background px-3 py-4 md:flex">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-6 flex flex-col gap-1">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
          const showBadge = link.href === "/messages" && unread > 0
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <link.icon className="size-5" />
              <span className="flex-1">{link.label}</span>
              {showBadge && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-semibold text-accent-foreground">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <Button render={<Link href="/feed?compose=1" />} nativeButton={false} className="glow-primary mt-4">
        <Plus className="size-4" />
        New post
      </Button>

      <div className="mt-auto">
        <Link
          href={`/u/${user.username}`}
          className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
        >
          <UserAvatar name={user.name} src={user.avatar_url} className="size-9" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {PROFILE_TYPE_LABELS[user.profile_type]}
            </p>
          </div>
        </Link>
      </div>
    </aside>
  )
}
