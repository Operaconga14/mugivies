import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"

export const metadata = { title: "Log in" }

export default async function LoginPage() {
  const user = await getCurrentUser()
  if (user) redirect("/feed")

  return (
    <AuthShell title="Welcome back" subtitle="Log in to your MuGivies account">
      <LoginForm />
    </AuthShell>
  )
}
