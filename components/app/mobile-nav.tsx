"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { NAV_LINKS } from "@/components/app/nav-links"
import { cn } from "@/lib/utils"

export function MobileNav({ unread }: { unread: number }) {
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-border bg-background/90 backdrop-blur-xl md:hidden">
      {NAV_LINKS.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
        const showBadge = link.href === "/messages" && unread > 0
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[0.65rem] font-medium transition-colors",
              active ? "text-primary" : "text-muted-foreground",
            )}
          >
            <link.icon className="size-5" />
            {link.label}
            {showBadge && (
              <span className="absolute right-1/2 top-1.5 translate-x-3 rounded-full bg-accent px-1 text-[0.6rem] font-semibold text-accent-foreground">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
