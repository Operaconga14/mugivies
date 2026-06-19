"use client"

import { useEffect, useState, useTransition } from "react"
import Link from "next/link"
import { Loader2, Send } from "lucide-react"
import { addComment, fetchComments } from "@/lib/actions/posts"
import { UserAvatar } from "@/components/shared/user-avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { timeAgo } from "@/lib/format"
import type { Comment, User } from "@/lib/types"

export function CommentsSection({
  postId,
  user,
  onCountChange,
}: {
  postId: string
  user: User
  onCountChange: (delta: number) => void
}) {
  const [comments, setComments] = useState<Comment[] | null>(null)
  const [value, setValue] = useState("")
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    let active = true
    fetchComments(postId).then((rows) => {
      if (active) setComments(rows)
    })
    return () => {
      active = false
    }
  }, [postId])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const content = value.trim()
    if (!content) return
    const fd = new FormData()
    fd.set("post_id", postId)
    fd.set("content", content)
    setValue("")
    startTransition(async () => {
      const res = await addComment({ ok: false }, fd)
      if (res.ok) {
        const rows = await fetchComments(postId)
        setComments(rows)
        onCountChange(1)
      }
    })
  }

  return (
    <div className="border-t border-border bg-muted/30 px-4 py-3">
      <form onSubmit={submit} className="flex items-center gap-2">
        <UserAvatar name={user.name} src={user.avatar_url} className="size-7" />
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Add a comment…"
          maxLength={1000}
          className="h-9"
        />
        <Button type="submit" size="icon-sm" disabled={isPending || !value.trim()}>
          <Send className="size-4" />
          <span className="sr-only">Send</span>
        </Button>
      </form>

      <div className="mt-3 flex flex-col gap-3">
        {comments === null ? (
          <Loader2 className="mx-auto my-2 size-4 animate-spin text-muted-foreground" />
        ) : comments.length === 0 ? (
          <p className="py-1 text-center text-xs text-muted-foreground">
            Be the first to comment.
          </p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="flex gap-2">
              <UserAvatar name={c.author_name} src={c.author_avatar} className="size-7 shrink-0" />
              <div className="min-w-0 flex-1 rounded-xl bg-card px-3 py-2">
                <div className="flex items-baseline gap-2">
                  <Link
                    href={`/u/${c.author_username}`}
                    className="text-sm font-medium hover:underline"
                  >
                    {c.author_name}
                  </Link>
                  <span className="text-xs text-muted-foreground">{timeAgo(c.created_at)}</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">{c.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
