import Link from "next/link"
import { MapPin, Globe, Pencil } from "lucide-react"
import { UserAvatar } from "@/components/shared/user-avatar"
import { ProfileTypeBadge } from "@/components/shared/profile-type-badge"
import { FollowButton } from "@/components/profile/follow-button"
import { MessageButton } from "@/components/profile/message-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { FullProfile } from "@/lib/data/profiles"

export function ProfileHeader({
  profile,
  isOwner,
  isAuthed,
}: {
  profile: FullProfile
  isOwner: boolean
  isAuthed: boolean
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative h-32 bg-secondary sm:h-44">
        {profile.banner_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.banner_url || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="ambient-grid h-full w-full" />
        )}
      </div>

      <div className="px-5 pb-5">
        <div className="-mt-10 flex items-end justify-between gap-3">
          <UserAvatar
            name={profile.name}
            src={profile.avatar_url}
            className="size-20 border-4 border-card sm:size-24"
          />
          <div className="flex items-center gap-2 pb-1">
            {isOwner ? (
              <Button variant="outline" render={<Link href="/settings/profile" />} nativeButton={false}>
                <Pencil className="size-4" />
                Edit profile
              </Button>
            ) : isAuthed ? (
              <>
                <MessageButton targetId={profile.id} />
                <FollowButton targetId={profile.id} following={profile.viewer_follows} />
              </>
            ) : null}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <h1 className="font-heading text-xl font-bold sm:text-2xl">{profile.name}</h1>
          <ProfileTypeBadge type={profile.profile_type} />
        </div>
        <p className="text-sm text-muted-foreground">@{profile.username}</p>

        {profile.headline && <p className="mt-2 font-medium text-pretty">{profile.headline}</p>}
        {profile.bio && <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">{profile.bio}</p>}

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
          {(profile.city || profile.country) && (
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              {[profile.city, profile.country].filter(Boolean).join(", ")}
            </span>
          )}
          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Globe className="size-4 text-primary" />
              Website
            </a>
          )}
        </div>

        <div className="mt-3 flex gap-5 text-sm">
          <span>
            <strong className="text-foreground">{profile.following_count}</strong>{" "}
            <span className="text-muted-foreground">Following</span>
          </span>
          <span>
            <strong className="text-foreground">{profile.follower_count}</strong>{" "}
            <span className="text-muted-foreground">Followers</span>
          </span>
        </div>

        {profile.genres?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {profile.genres.map((g) => (
              <Badge key={g} variant="secondary">
                {g}
              </Badge>
            ))}
          </div>
        )}
        {profile.instruments?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {profile.instruments.map((i) => (
              <Badge key={i} variant="outline">
                {i}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
