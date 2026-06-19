"use client"

import { useActionState, useEffect, useState } from "react"
import { ImagePlus, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { updateProfile } from "@/lib/actions/profile"
import { useMediaUpload } from "@/hooks/use-media-upload"
import { UserAvatar } from "@/components/shared/user-avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { FullProfile } from "@/lib/data/profiles"

export function ProfileEditForm({ profile }: { profile: FullProfile }) {
  const [state, formAction, pending] = useActionState(updateProfile, { ok: false })
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url ?? "")
  const [bannerUrl, setBannerUrl] = useState(profile.banner_url ?? "")
  const { upload, uploading } = useMediaUpload()

  useEffect(() => {
    if (state.ok) toast.success("Profile updated")
    else if (state.error) toast.error(state.error)
  }, [state])

  async function pickAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await upload(file)
    if (url) setAvatarUrl(url)
  }

  async function pickBanner(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await upload(file)
    if (url) setBannerUrl(url)
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="avatar_url" value={avatarUrl} />
      <input type="hidden" name="banner_url" value={bannerUrl} />

      <div className="overflow-hidden rounded-xl border border-border">
        <div className="relative h-28 bg-secondary">
          {bannerUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={bannerUrl || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="ambient-grid h-full w-full" />
          )}
          <label className="absolute right-3 top-3 flex cursor-pointer items-center gap-1.5 rounded-lg bg-background/80 px-3 py-1.5 text-xs backdrop-blur">
            <ImagePlus className="size-3.5" />
            Banner
            <input type="file" accept="image/*" hidden onChange={pickBanner} />
          </label>
        </div>
        <div className="-mt-8 flex items-end gap-3 px-4 pb-4">
          <UserAvatar name={profile.name} src={avatarUrl} className="size-16 border-4 border-card" />
          <label className="mb-1 flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs">
            {uploading ? <Loader2 className="size-3.5 animate-spin" /> : <ImagePlus className="size-3.5" />}
            Change photo
            <input type="file" accept="image/*" hidden onChange={pickAvatar} />
          </label>
        </div>
      </div>

      <div>
        <Label htmlFor="name">Display name</Label>
        <Input id="name" name="name" defaultValue={profile.name} required />
      </div>
      <div>
        <Label htmlFor="headline">Headline</Label>
        <Input id="headline" name="headline" defaultValue={profile.headline ?? ""} placeholder="Producer & DJ · Berlin" />
      </div>
      <div>
        <Label htmlFor="bio">Bio</Label>
        <Textarea id="bio" name="bio" defaultValue={profile.bio ?? ""} className="min-h-28" placeholder="Tell the community about yourself…" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="city">City</Label>
          <Input id="city" name="city" defaultValue={profile.city ?? ""} />
        </div>
        <div>
          <Label htmlFor="country">Country</Label>
          <Input id="country" name="country" defaultValue={profile.country ?? ""} />
        </div>
      </div>
      <div>
        <Label htmlFor="website">Website</Label>
        <Input id="website" name="website" type="url" defaultValue={profile.website ?? ""} placeholder="https://" />
      </div>
      <div>
        <Label htmlFor="genres">Genres</Label>
        <Input id="genres" name="genres" defaultValue={profile.genres?.join(", ") ?? ""} placeholder="House, Techno, Disco" />
        <p className="mt-1 text-xs text-muted-foreground">Comma-separated</p>
      </div>
      <div>
        <Label htmlFor="instruments">Instruments / skills</Label>
        <Input id="instruments" name="instruments" defaultValue={profile.instruments?.join(", ") ?? ""} placeholder="Vocals, Guitar, Mixing" />
        <p className="mt-1 text-xs text-muted-foreground">Comma-separated</p>
      </div>

      <Button type="submit" className="glow-primary" disabled={pending || uploading}>
        {pending ? "Saving…" : "Save changes"}
      </Button>
    </form>
  )
}
