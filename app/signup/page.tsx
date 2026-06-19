import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { AuthShell } from "@/components/auth/auth-shell"
import { SignupForm } from "@/components/auth/signup-form"
import { getCurrentUser } from "@/lib/auth"

export const metadata: Metadata = { title: "Join" }

export default async function SignupPage() {
  if (await getCurrentUser()) redirect("/feed")
  return (
    <AuthShell
      title="Join MuGivies"
      subtitle="Create your free profile and connect with the music world."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthShell>
  )
}
