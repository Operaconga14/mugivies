import { requireUser } from "@/lib/auth"
import { getConversations } from "@/lib/data/messages"
import { ConversationList } from "@/components/messages/conversation-list"
import { MessageCircle } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function MessagesPage() {
  const user = await requireUser()
  const conversations = await getConversations(user.id)

  return (
    <div className="mx-auto w-full max-w-2xl">
      <header className="flex items-center gap-2 border-b border-border px-4 py-4">
        <MessageCircle className="size-5 text-primary" />
        <h1 className="font-heading text-xl font-bold">Messages</h1>
      </header>
      <ConversationList conversations={conversations} />
    </div>
  )
}
