"use client"

import { useState } from "react"
import Link from "next/link"
import { MessageCircle, MoreHorizontal, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { ReactionBar } from "@/components/feed/reaction-bar"
import { CommentsSection } from "@/components/feed/comments-section"
import { UserAvatar } from "@/components/shared/user-avatar"
import { ProfileTypeBadge } from "@/components/shared/profile-type-badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { deletePost } from "@/lib/actions/posts"
import { timeAgo } from "@/lib/format"
import type { Post, User } from "@/lib/types"

export function PostCard({ post, user }: { post: Post; user: User }) {
  const [showComments, setShowComments] = useState(false)
  const [commentCount, setCommentCount] = useState(post.comment_count)
  const [deleted, setDeleted] = useState(false)
  const isAuthor = post.author_id === user.id

  if (deleted) return null

  return (
    <article className="border-b border-border">
      <div className="flex gap-3 p-4">
        <Link href={`/u/${post.author_username}`} className="shrink-0">
          <UserAvatar name={post.author_name} src={post.author_avatar} className="size-10" />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Link href={`/u/${post.author_username}`} className="font-medium hover:underline">
                {post.author_name}
              </Link>
              <ProfileTypeBadge type={post.author_type} className="text-[0.65rem]" />
              <span className="text-sm text-muted-foreground">
                @{post.author_username} · {timeAgo(post.created_at)}
              </span>
            </div>
            {isAuthor && (
              <DropdownMenu>
                <DropdownMenuTrigger className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted">
                  <MoreHorizontal className="size-4" />
                  <span className="sr-only">Post options</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={async () => {
                      setDeleted(true)
                      await deletePost(post.id)
                      toast.success("Post deleted")
                    }}
                  >
                    <Trash2 className="size-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          <p className="mt-1 whitespace-pre-wrap text-pretty leading-relaxed text-foreground/95">
            {post.content}
          </p>

          {post.media_url && post.media_type === "image" && (
            <div className="mt-3 overflow-hidden rounded-xl border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.media_url || "/placeholder.svg"} alt="Post media" className="max-h-[32rem] w-full object-cover" />
            </div>
          )}
          {post.media_url && post.media_type === "audio" && (
            <audio controls src={post.media_url} className="mt-3 w-full">
              Your browser does not support audio playback.
            </audio>
          )}

          <div className="mt-3 flex items-center justify-between">
            <ReactionBar
              postId={post.id}
              count={post.reaction_count}
              viewerReacted={post.viewer_reacted}
            />
            <button
              type="button"
              onClick={() => setShowComments((v) => !v)}
              className="flex items-center gap-1.5 rounded-full px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <MessageCircle className="size-4" />
              {commentCount}
            </button>
          </div>
        </div>
      </div>

      {showComments && (
        <CommentsSection
          postId={post.id}
          user={user}
          onCountChange={(d) => setCommentCount((c) => c + d)}
        />
      )}
    </article>
  )
}
