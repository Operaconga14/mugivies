import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getCurrentUser } from "@/lib/auth"
import { getProfileByUsername } from "@/lib/data/profiles"
import { getUserPosts } from "@/lib/data/feed"
import { ProfileHeader } from "@/components/profile/profile-header"
import { PostCard } from "@/components/feed/post-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Music2 } from "lucide-react"

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>
}): Promise<Metadata> {
  const { username } = await params
  return { title: `@${username} · MuGivies` }
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const { username } = await params
  const viewer = await getCurrentUser()
  const profile = await getProfileByUsername(username, viewer?.id ?? null)
  if (!profile) notFound()

  const posts = await getUserPosts(profile.id, viewer?.id ?? null)
  const isOwner = viewer?.id === profile.id

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <ProfileHeader profile={profile} isOwner={isOwner} isAuthed={!!viewer} />

      <Tabs defaultValue="posts" className="mt-6">
        <TabsList className="w-full">
          <TabsTrigger value="posts" className="flex-1">
            Posts
          </TabsTrigger>
          <TabsTrigger value="media" className="flex-1">
            Media
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="mt-4">
          {posts.length === 0 || !viewer ? (
            <EmptyState label="No posts yet" />
          ) : (
            <div className="overflow-hidden rounded-xl border border-border">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} user={viewer} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="media" className="mt-4">
          {profile.gallery?.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {profile.gallery.map((item, i) =>
                item.type === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={item.url || "/placeholder.svg"}
                    alt={item.caption ?? "Gallery item"}
                    className="aspect-square w-full rounded-lg object-cover"
                  />
                ) : item.type === "audio" ? (
                  <audio key={i} controls src={item.url} className="col-span-2 w-full sm:col-span-3" />
                ) : (
                  <video key={i} controls src={item.url} className="aspect-square w-full rounded-lg object-cover" />
                ),
              )}
            </div>
          ) : (
            <EmptyState label="No media yet" />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <Music2 className="size-8 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
