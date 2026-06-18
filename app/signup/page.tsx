import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { AuthShell } from "@/components/auth/auth-shell"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata = { title: "Sign up" }

export default async function SignupPage() {
  const user = await getCurrentUser()
  if (user) redirect("/feed")

  return (
    <AuthShell title="Join MuGivies" subtitle="Create your account and connect with the music world">
      <SignupForm />
    </AuthShell>
  )
}
