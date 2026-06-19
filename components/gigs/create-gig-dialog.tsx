"use client"

import { useState, useTransition } from "react"
import { Plus, ImagePlus, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { createGig } from "@/lib/actions/gigs"
import { useMediaUpload } from "@/hooks/use-media-upload"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { GENRES } from "@/lib/types"

export function CreateGigDialog() {
  const [open, setOpen] = useState(false)
  const [genre, setGenre] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [isPending, startTransition] = useTransition()
  const { upload, uploading } = useMediaUpload()

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await upload(file)
    if (url) setImageUrl(url)
  }

  function action(formData: FormData) {
    formData.set("genre", genre)
    formData.set("image_url", imageUrl)
    startTransition(async () => {
      const res = await createGig({ ok: false }, formData)
      // createGig redirects on success; only reaches here on error
      if (res && !res.ok) toast.error(res.error ?? "Could not create gig.")
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="glow-primary" />}>
        <Plus className="size-4" />
        Post a gig
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Post a gig</DialogTitle>
          <DialogDescription>
            List a show or booking opportunity for the community.
          </DialogDescription>
        </DialogHeader>
        <form action={action} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" placeholder="Live set at The Underground" required />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" placeholder="Tell artists what you're looking for…" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="venue_name">Venue</Label>
              <Input id="venue_name" name="venue_name" placeholder="The Underground" />
            </div>
            <div>
              <Label>Genre</Label>
              <Select value={genre} onValueChange={(v) => setGenre(v ?? "")} required>
                <SelectTrigger>
                  <SelectValue placeholder="Pick one" />
                </SelectTrigger>
                <SelectContent>
                  {GENRES.map((g) => (
                    <SelectItem key={g} value={g}>
                      {g}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" placeholder="Berlin" required />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input id="country" name="country" placeholder="Germany" required />
            </div>
          </div>
          <div>
            <Label htmlFor="event_date">Date &amp; time</Label>
            <Input id="event_date" name="event_date" type="datetime-local" required />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label htmlFor="payment_min">Pay min</Label>
              <Input id="payment_min" name="payment_min" type="number" min="0" placeholder="200" />
            </div>
            <div>
              <Label htmlFor="payment_max">Pay max</Label>
              <Input id="payment_max" name="payment_max" type="number" min="0" placeholder="500" />
            </div>
            <div>
              <Label htmlFor="capacity">Capacity</Label>
              <Input id="capacity" name="capacity" type="number" min="0" placeholder="300" />
            </div>
          </div>

          <div>
            <input id="gig-image" type="file" accept="image/*" hidden onChange={handleFile} />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById("gig-image")?.click()}
              disabled={uploading}
              className="w-full"
            >
              {uploading ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
              {imageUrl ? "Image added" : "Add cover image"}
            </Button>
            {imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imageUrl || "/placeholder.svg"} alt="Gig cover" className="mt-2 max-h-40 w-full rounded-lg object-cover" />
            )}
          </div>

          <Button type="submit" className="glow-primary" disabled={isPending || uploading || !genre}>
            {isPending ? "Posting…" : "Post gig"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
