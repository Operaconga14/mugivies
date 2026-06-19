import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#gigs" className="transition-colors hover:text-foreground">
            Gigs
          </a>
          <a href="#jobs" className="transition-colors hover:text-foreground">
            Jobs
          </a>
          <a href="#community" className="transition-colors hover:text-foreground">
            Community
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button render={<Link href="/login" />} nativeButton={false} variant="ghost" size="sm">
            Log in
          </Button>
          <Button render={<Link href="/signup" />} nativeButton={false} size="sm" className="glow-primary">
            Join free
          </Button>
        </div>
      </div>
    </header>
  )
}
