"use client"

import { useState, useTransition } from "react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { createJob } from "@/lib/actions/jobs"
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
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { JOB_TYPE_LABELS, GENRES, type JobType } from "@/lib/types"

export function CreateJobDialog() {
  const [open, setOpen] = useState(false)
  const [jobType, setJobType] = useState<string>("full_time")
  const [genre, setGenre] = useState("")
  const [remote, setRemote] = useState(false)
  const [isPending, startTransition] = useTransition()

  function action(formData: FormData) {
    formData.set("job_type", jobType)
    formData.set("genre", genre)
    formData.set("remote", remote ? "true" : "false")
    startTransition(async () => {
      const res = await createJob({ ok: false }, formData)
      if (res && !res.ok) toast.error(res.error ?? "Could not post job.")
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="glow-primary" />}>
        <Plus className="size-4" />
        Post a job
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Post a job</DialogTitle>
          <DialogDescription>
            Hire talent from the global music community.
          </DialogDescription>
        </DialogHeader>
        <form action={action} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="title">Role title</Label>
            <Input id="title" name="title" placeholder="Touring Sound Engineer" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="company">Company</Label>
              <Input id="company" name="company" placeholder="Skyline Touring" required />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" placeholder="Los Angeles, USA" required />
            </div>
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Describe the role, responsibilities, and requirements…"
              className="min-h-28"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Job type</Label>
              <Select value={jobType} onValueChange={(v) => setJobType(v ?? "full_time")}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(JOB_TYPE_LABELS) as JobType[]).map((t) => (
                    <SelectItem key={t} value={t}>
                      {JOB_TYPE_LABELS[t]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Genre (optional)</Label>
              <Select value={genre} onValueChange={(v) => setGenre(v ?? "")}>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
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
              <Label htmlFor="salary_min">Salary min</Label>
              <Input id="salary_min" name="salary_min" type="number" min="0" placeholder="40000" />
            </div>
            <div>
              <Label htmlFor="salary_max">Salary max</Label>
              <Input id="salary_max" name="salary_max" type="number" min="0" placeholder="80000" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="remote-toggle" checked={remote} onCheckedChange={setRemote} />
            <Label htmlFor="remote-toggle" className="cursor-pointer">
              Remote friendly
            </Label>
          </div>
          <Button type="submit" className="glow-primary" disabled={isPending}>
            {isPending ? "Posting…" : "Post job"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
