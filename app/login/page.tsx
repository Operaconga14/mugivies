import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"
import { getCurrentUser } from "@/lib/auth"

export const metadata: Metadata = { title: "Log in" }

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/feed")
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your MuGivies account."
      footer={
        <>
          New here?{" "}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}
