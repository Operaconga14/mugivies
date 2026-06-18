"use client"

import { useActionState } from "react"
import Link from "next/link"
import { signupAction } from "@/lib/actions/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PROFILE_TYPES, PROFILE_TYPE_LABELS } from "@/lib/types"
import type { ProfileType } from "@/lib/types"
import { Loader2 } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function SignupForm() {
  const [state, action, pending] = useActionState(signupAction, null)
  const [selectedType, setSelectedType] = useState<ProfileType>("musician")

  return (
    <form action={action} className="flex flex-col gap-5">
      <div className="grid gap-2">
        <Label>I am a...</Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PROFILE_TYPES.map((type) => (
            <button
              type="button"
              key={type}
              onClick={() => setSelectedType(type)}
              className={cn(
                "rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                selectedType === type
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40",
              )}
            >
              {PROFILE_TYPE_LABELS[type]}
            </button>
          ))}
        </div>
        <input type="hidden" name="profileType" value={selectedType} />
        {state?.fieldErrors?.profileType && (
          <p className="text-xs text-destructive">{state.fieldErrors.profileType[0]}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="displayName">Display name</Label>
        <Input id="displayName" name="displayName" placeholder="Your name or stage name" required />
        {state?.fieldErrors?.displayName && (
          <p className="text-xs text-destructive">{state.fieldErrors.displayName[0]}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required />
        {state?.fieldErrors?.email && <p className="text-xs text-destructive">{state.fieldErrors.email[0]}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" placeholder="At least 8 characters" required />
        {state?.fieldErrors?.password && <p className="text-xs text-destructive">{state.fieldErrors.password[0]}</p>}
      </div>

      {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

      <Button type="submit" disabled={pending} className="w-full">
        {pending && <Loader2 className="size-4 animate-spin" />}
        Create account
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:underline">
          Log in
        </Link>
      </p>
    </form>
  )
}
