"use client"

import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { JOB_TYPE_LABELS, type JobType } from "@/lib/types"

export function JobFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    router.replace(`${pathname}?${next.toString()}`)
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          defaultValue={params.get("q") ?? ""}
          placeholder="Search roles or companies…"
          className="pl-9"
          onChange={(e) => update("q", e.target.value)}
        />
      </div>
      <Select
        value={params.get("job_type") ?? "all"}
        onValueChange={(v) => update("job_type", !v || v === "all" ? "" : v)}
      >
        <SelectTrigger className="sm:w-44">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          {(Object.keys(JOB_TYPE_LABELS) as JobType[]).map((t) => (
            <SelectItem key={t} value={t}>
              {JOB_TYPE_LABELS[t]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex items-center gap-2">
        <Switch
          id="remote"
          checked={params.get("remote") === "1"}
          onCheckedChange={(c) => update("remote", c ? "1" : "")}
        />
        <Label htmlFor="remote" className="cursor-pointer text-sm">
          Remote only
        </Label>
      </div>
    </div>
  )
}
