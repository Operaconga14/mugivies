"use client"

import { useRef, useState, useTransition } from "react"
import { ImagePlus, Loader2, X } from "lucide-react"
import { toast } from "sonner"
import { createPost } from "@/lib/actions/posts"
import { useMediaUpload } from "@/hooks/use-media-upload"
import { UserAvatar } from "@/components/shared/user-avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { User } from "@/lib/types"

export function PostComposer({ user }: { user: User }) {
  const [content, setContent] = useState("")
  const [mediaUrl, setMediaUrl] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const { upload, uploading, error } = useMediaUpload()
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await upload(file)
    if (url) setMediaUrl(url)
  }

  function handleSubmit() {
    if (!content.trim()) {
      toast.error("Write something first.")
      return
    }
    const fd = new FormData()
    fd.set("content", content)
    if (mediaUrl) {
      fd.set("media_url", mediaUrl)
      fd.set("media_type", "image")
    }
    startTransition(async () => {
      const res = await createPost({ ok: false }, fd)
      if (res.ok) {
        setContent("")
        setMediaUrl(null)
        toast.success("Posted!")
      } else {
        toast.error(res.error ?? "Could not post.")
      }
    })
  }

  return (
    <div className="flex gap-3 border-b border-border p-4">
      <UserAvatar name={user.name} src={user.avatar_url} className="size-10 shrink-0" />
      <div className="flex-1">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share an update, drop a track, or announce a show…"
          className="min-h-20 resize-none border-0 bg-transparent px-0 text-base focus-visible:ring-0"
          maxLength={2000}
        />

        {mediaUrl && (
          <div className="relative mt-2 overflow-hidden rounded-xl border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl || "/placeholder.svg"} alt="Attached media" className="max-h-80 w-full object-cover" />
            <button
              type="button"
              onClick={() => setMediaUrl(null)}
              className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-background/80 text-foreground backdrop-blur"
              aria-label="Remove media"
            >
              <X className="size-4" />
            </button>
          </div>
        )}

        {error && <p className="mt-2 text-xs text-destructive">{error}</p>}

        <div className="mt-3 flex items-center justify-between">
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
            Photo
          </Button>
          <Button onClick={handleSubmit} disabled={isPending || uploading} className="glow-primary">
            {isPending ? "Posting…" : "Post"}
          </Button>
        </div>
      </div>
    </div>
  )
}
