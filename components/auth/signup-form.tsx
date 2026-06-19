"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Mic2, Building2, Megaphone, Briefcase, Heart } from "lucide-react"
import { signup } from "@/lib/actions/auth"
import { initialActionState } from "@/lib/action-state"
import { PROFILE_TYPES, PROFILE_TYPE_LABELS, type ProfileType } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FieldError, SubmitError } from "@/components/auth/field-error"
import { useState } from "react"
import { cn } from "@/lib/utils"

const ICONS: Record<ProfileType, typeof Mic2> = {
  musician: Mic2,
  venue: Building2,
  promoter: Megaphone,
  employer: Briefcase,
  fan: Heart,
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" className="w-full glow-primary" disabled={pending}>
      {pending ? "Creating account..." : "Create account"}
    </Button>
  )
}

export function SignupForm() {
  const [state, formAction] = useActionState(signup, initialActionState)
  const [type, setType] = useState<ProfileType>("musician")

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <SubmitError message={state.fieldErrors ? undefined : state.error} />

      <div>
        <Label className="mb-2 block">I am a…</Label>
        <div className="grid grid-cols-3 gap-2">
          {PROFILE_TYPES.map((t: ProfileType) => {
            const Icon = ICONS[t]
            const active = type === t
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-lg border p-2.5 text-xs transition-colors",
                  active
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-muted-foreground hover:border-primary/40",
                )}
                aria-pressed={active}
              >
                <Icon className="size-4" />
                {PROFILE_TYPE_LABELS[t]}
              </button>
            )
          })}
        </div>
        <input type="hidden" name="profile_type" value={type} />
        <FieldError messages={state.fieldErrors?.profile_type} />
      </div>

      <div>
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" placeholder="Alex Rivera" autoComplete="name" />
        <FieldError messages={state.fieldErrors?.name} />
      </div>

      <div>
        <Label htmlFor="username">Username</Label>
        <Input id="username" name="username" placeholder="alexrivera" autoComplete="username" />
        <FieldError messages={state.fieldErrors?.username} />
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
        <FieldError messages={state.fieldErrors?.email} />
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" placeholder="At least 8 characters" autoComplete="new-password" />
        <FieldError messages={state.fieldErrors?.password} />
      </div>

      <SubmitButton />
    </form>
  )
}
