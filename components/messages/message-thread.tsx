"use client"

import { useEffect, useRef, useState } from "react"
import { Send } from "lucide-react"
import { sendMessage, markThreadRead } from "@/lib/actions/messages"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { formatDateTime } from "@/lib/format"
import type { Message } from "@/lib/types"

export function MessageThread({
  initialMessages,
  currentUserId,
  partnerId,
}: {
  initialMessages: Message[]
  currentUserId: string
  partnerId: string
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [value, setValue] = useState("")
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    markThreadRead(partnerId)
  }, [partnerId])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const content = value.trim()
    if (!content || sending) return

    const optimistic: Message = {
      id: `tmp-${Date.now()}`,
      sender_id: currentUserId,
      recipient_id: partnerId,
      content,
      read_at: null,
      created_at: new Date().toISOString(),
    }
    setMessages((m) => [...m, optimistic])
    setValue("")
    setSending(true)

    const fd = new FormData()
    fd.set("recipient_id", partnerId)
    fd.set("content", content)
    const res = await sendMessage({ ok: false }, fd)
    if (!res.ok) {
      setMessages((m) => m.filter((msg) => msg.id !== optimistic.id))
      setValue(content)
    }
    setSending(false)
  }

  return (
    <div className="flex h-[calc(100dvh-8rem)] flex-col md:h-[calc(100dvh-4rem)]">
      <div className="flex-1 space-y-3 overflow-y-auto px-1 py-4">
        {messages.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            Say hello to start the conversation.
          </p>
        )}
        {messages.map((m) => {
          const mine = m.sender_id === currentUserId
          return (
            <div key={m.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-2 text-sm",
                  mine
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm bg-card text-card-foreground",
                )}
              >
                <p className="whitespace-pre-wrap break-words">{m.content}</p>
                <p className={cn("mt-1 text-[10px]", mine ? "text-primary-foreground/70" : "text-muted-foreground")}>
                  {formatDateTime(m.created_at)}
                </p>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border pt-3">
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a message…"
          className="flex-1"
        />
        <Button type="submit" size="icon" disabled={!value.trim() || sending} className="glow-primary">
          <Send className="size-4" />
          <span className="sr-only">Send</span>
        </Button>
      </form>
    </div>
  )
}
