"use client"

import { useState, useTransition } from "react"
import { UserPlus, UserCheck } from "lucide-react"
import { toggleFollow } from "@/lib/actions/social"
import { Button } from "@/components/ui/button"

export function FollowButton({
  targetId,
  following,
}: {
  targetId: string
  following: boolean
}) {
  const [isFollowing, setIsFollowing] = useState(following)
  const [isPending, startTransition] = useTransition()

  function toggle() {
    setIsFollowing((v) => !v)
    startTransition(async () => {
      await toggleFollow(targetId)
    })
  }

  return (
    <Button
      onClick={toggle}
      disabled={isPending}
      variant={isFollowing ? "outline" : "default"}
      className={isFollowing ? "" : "glow-primary"}
    >
      {isFollowing ? (
        <>
          <UserCheck className="size-4" />
          Following
        </>
      ) : (
        <>
          <UserPlus className="size-4" />
          Follow
        </>
      )}
    </Button>
  )
}
