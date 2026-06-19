import Link from "next/link"
import { Logo } from "@/components/brand/logo"

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
  footer: React.ReactNode
}) {
  return (
    <div className="ambient-grid flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-8">
        <Logo />
      </div>
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h1 className="font-heading text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{footer}</p>
      <Link href="/" className="mt-2 text-xs text-muted-foreground/70 transition-colors hover:text-foreground">
        Back to home
      </Link>
    </div>
  )
}
