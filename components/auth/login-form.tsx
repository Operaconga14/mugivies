"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { login } from "@/lib/actions/auth"
import { initialActionState } from "@/lib/action-state"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FieldError, SubmitError } from "@/components/auth/field-error"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" className="w-full glow-primary" disabled={pending}>
      {pending ? "Signing in..." : "Sign in"}
    </Button>
  )
}

export function LoginForm() {
  const [state, formAction] = useActionState(login, initialActionState)

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <SubmitError message={state.fieldErrors ? undefined : state.error} />
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
        <FieldError messages={state.fieldErrors?.email} />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" placeholder="Your password" autoComplete="current-password" />
        <FieldError messages={state.fieldErrors?.password} />
      </div>
      <SubmitButton />
    </form>
  )
}
