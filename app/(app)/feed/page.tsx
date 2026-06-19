import type { Metadata } from "next"
import { requireUser } from "@/lib/auth"
import { getFeed, getFollowingFeed } from "@/lib/data/feed"
import { PostComposer } from "@/components/feed/post-composer"
import { FeedList } from "@/components/feed/feed-list"
import { PageHeader } from "@/components/app/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = { title: "Home" }

export default async function FeedPage() {
  const user = await requireUser()
  const [forYou, following] = await Promise.all([
    getFeed(user.id),
    getFollowingFeed(user.id),
  ])

  return (
    <div className="mx-auto max-w-2xl border-x border-border">
      <PageHeader title="Home" description="The latest from the music community" />
      <Tabs defaultValue="for-you">
        <div className="border-b border-border px-2 pt-2">
          <TabsList className="w-full justify-start gap-1 bg-transparent p-0">
            <TabsTrigger value="for-you">For you</TabsTrigger>
            <TabsTrigger value="following">Following</TabsTrigger>
          </TabsList>
        </div>

        <PostComposer user={user} />

        <TabsContent value="for-you" className="mt-0">
          <FeedList
            posts={forYou}
            user={user}
            emptyLabel="When people post, you'll see it here. Be the first to share something!"
          />
        </TabsContent>
        <TabsContent value="following" className="mt-0">
          <FeedList
            posts={following}
            user={user}
            emptyLabel="Follow musicians, venues and promoters to fill this feed."
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
