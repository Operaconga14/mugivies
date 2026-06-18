import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { MarketingNav } from "@/components/marketing/marketing-nav"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/brand/logo"
import { Mic2, Building2, Megaphone, Heart, Briefcase, Music, Calendar, MessageSquare, Globe } from "lucide-react"

const roles = [
  { icon: Mic2, title: "Musicians", desc: "Show your sound, land gigs, and grow your audience." },
  { icon: Building2, title: "Venues", desc: "Discover talent and book the right acts for every night." },
  { icon: Megaphone, title: "Promoters", desc: "Build lineups and connect with artists worldwide." },
  { icon: Briefcase, title: "Employers", desc: "Hire roadies, engineers, and crew for tours and events." },
  { icon: Heart, title: "Fans", desc: "Follow the artists you love and never miss a show." },
]

const features = [
  { icon: Music, title: "Community Feed", desc: "Share tracks, photos, and updates with a global music network." },
  { icon: Calendar, title: "Gig Discovery", desc: "Find and book gigs by genre, location, budget, and date." },
  { icon: Briefcase, title: "Industry Jobs", desc: "A dedicated board for touring, studio, and venue work." },
  { icon: MessageSquare, title: "Direct Messaging", desc: "Negotiate deals and collaborate in real conversations." },
  { icon: Globe, title: "Global Reach", desc: "Connect across cities and continents in one platform." },
  { icon: Heart, title: "Reactions & Follows", desc: "Build a following and engage with the people who matter." },
]

export default async function HomePage() {
  const user = await getCurrentUser()
  if (user) redirect("/feed")

  return (
    <div className="flex min-h-dvh flex-col">
      <MarketingNav />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src="/hero-crowd.png" alt="" fill priority className="object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </div>
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center md:py-36">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="size-1.5 rounded-full bg-primary" />
              The home for the global music industry
            </span>
            <h1 className="max-w-3xl text-balance font-sans text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Where music careers <span className="text-primary">connect</span> and{" "}
              <span className="text-accent">grow</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              MuGivies brings musicians, venues, promoters, employers, and fans together. Build your profile, find gigs,
              hire crew, and grow your audience — all in one place.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="px-8">
                <Link href="/signup">Get started free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-8">
                <Link href="/login">I already have an account</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-20">
          <div className="mb-12 text-center">
            <h2 className="text-balance font-sans text-3xl font-bold tracking-tight md:text-4xl">
              Everything the industry needs
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
              One platform that replaces a dozen scattered tools and group chats.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <div className="mb-4 inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <f.icon className="size-5" />
                </div>
                <h3 className="font-sans text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Roles */}
        <section id="roles" className="border-y border-border bg-card/30">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <div className="mb-12 text-center">
              <h2 className="text-balance font-sans text-3xl font-bold tracking-tight md:text-4xl">
                Built for everyone in music
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
                Whatever your role, MuGivies has a place for you.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {roles.map((r) => (
                <div key={r.title} className="rounded-xl border border-border bg-card p-6 text-center">
                  <div className="mx-auto mb-4 inline-flex size-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <r.icon className="size-6" />
                  </div>
                  <h3 className="font-sans font-semibold">{r.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="community" className="mx-auto max-w-6xl px-4 py-24 text-center">
          <h2 className="mx-auto max-w-2xl text-balance font-sans text-3xl font-bold tracking-tight md:text-5xl">
            Your next gig is one connection away
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
            Join thousands of artists and industry pros already building their careers on MuGivies.
          </p>
          <Button asChild size="lg" className="mt-8 px-10">
            <Link href="/signup">Join MuGivies</Link>
          </Button>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
          <Logo />
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MuGivies. Made for the music world.
          </p>
        </div>
      </footer>
    </div>
  )
}
