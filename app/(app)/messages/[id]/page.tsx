import { notFound } from "next/navigation"
import Link from "next/link"
import { requireUser } from "@/lib/auth"
import { getThread, getMessagePartner } from "@/lib/data/messages"
import { MessageThread } from "@/components/messages/message-thread"
import { UserAvatar } from "@/components/shared/user-avatar"
import { ArrowLeft } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function MessageThreadPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await requireUser()

  if (id === user.id) notFound()
  const partner = await getMessagePartner(id)
  if (!partner) notFound()

  const messages = await getThread(user.id, id)

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col px-4">
      <header className="flex items-center gap-3 border-b border-border py-3">
        <Link href="/messages" className="text-muted-foreground transition-colors hover:text-foreground md:hidden">
          <ArrowLeft className="size-5" />
        </Link>
        <Link href={`/u/${partner.username}`} className="flex items-center gap-3">
          <UserAvatar name={partner.name} src={partner.avatar_url} className="size-10" />
          <div>
            <p className="font-medium leading-tight">{partner.name}</p>
            <p className="text-xs text-muted-foreground">@{partner.username}</p>
          </div>
        </Link>
      </header>

      <MessageThread initialMessages={messages} currentUserId={user.id} partnerId={id} />
    </div>
  )
}
