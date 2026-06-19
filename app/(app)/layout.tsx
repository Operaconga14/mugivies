import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { getUnreadMessageCount } from "@/lib/data/messages"
import { Sidebar } from "@/components/app/sidebar"
import { MobileNav } from "@/components/app/mobile-nav"
import { TopBar } from "@/components/app/top-bar"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()
  if (!user) redirect("/login")

  const unread = await getUnreadMessageCount(user.id)

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl">
      <Sidebar user={user} unread={unread} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar user={user} />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
      </div>
      <MobileNav unread={unread} />
    </div>
  )
}
