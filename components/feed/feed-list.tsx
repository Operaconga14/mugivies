import { PostCard } from "@/components/feed/post-card"
import type { Post, User } from "@/lib/types"

export function FeedList({
  posts,
  user,
  emptyLabel,
}: {
  posts: Post[]
  user: User
  emptyLabel: string
}) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-4 py-16 text-center">
        <p className="font-heading text-lg font-semibold">Nothing here yet</p>
        <p className="max-w-xs text-sm text-muted-foreground">{emptyLabel}</p>
      </div>
    )
  }
  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} user={user} />
      ))}
    </div>
  )
}
