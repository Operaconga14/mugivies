import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"
import {
  Calendar,
  Briefcase,
  Users,
  MessageCircle,
  Mic2,
  Building2,
  Megaphone,
  Heart,
  ArrowRight,
} from "lucide-react"
import { MarketingNav } from "@/components/marketing/marketing-nav"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import { getCurrentUser } from "@/lib/auth"

const features = [
  {
    icon: Calendar,
    title: "Discover gigs",
    body: "Browse live shows and bookings worldwide. Filter by city, genre and budget, then apply in one tap.",
    anchor: "gigs",
  },
  {
    icon: Briefcase,
    title: "Find music jobs",
    body: "From touring techs to label roles, the job board connects talent with employers across the industry.",
    anchor: "jobs",
  },
  {
    icon: Users,
    title: "Build your network",
    body: "Follow musicians, venues and promoters. Grow an audience that actually shows up.",
    anchor: "community",
  },
  {
    icon: MessageCircle,
    title: "Message directly",
    body: "Close bookings and collaborations with built-in direct messaging — no middlemen.",
    anchor: "community",
  },
]

const personas = [
  { icon: Mic2, label: "Musicians" },
  { icon: Building2, label: "Venues" },
  { icon: Megaphone, label: "Promoters" },
  { icon: Briefcase, label: "Employers" },
  { icon: Heart, label: "Fans" },
]

export default async function Page() {
  const user = await getCurrentUser()
  if (user) redirect("/feed")

  return (
    <div className="min-h-screen">
      <MarketingNav />

      {/* Hero */}
      <section className="ambient-grid relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              The global music community
            </span>
            <h1 className="text-balance font-heading text-4xl font-bold leading-[1.05] md:text-6xl">
              Where the music <span className="text-primary text-glow">scene</span> connects.
            </h1>
            <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              MuGivies brings musicians, venues, promoters, employers and fans together. Discover gigs, land jobs, share
              your sound, and grow your career.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button render={<Link href="/signup" />} nativeButton={false} size="lg" className="glow-primary">
                Join the community
                <ArrowRight className="size-4" />
              </Button>
              <Button render={<Link href="/login" />} nativeButton={false} size="lg" variant="outline">
                I already have an account
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
              {personas.map((p) => (
                <span key={p.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <p.icon className="size-4 text-primary" />
                  {p.label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border glow-accent">
              <Image
                src="/hero-crowd.png"
                alt="A live music crowd lit by neon stage lights"
                width={720}
                height={540}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="mb-12 flex flex-col gap-3">
            <h2 className="text-balance font-heading text-3xl font-bold md:text-4xl">
              Everything the scene needs, in one place
            </h2>
            <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              Stop juggling five apps. MuGivies is your feed, your booking inbox, your job board and your network — built
              for the people who make music happen.
            </p>
          </div>
          <div id="jobs" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                id={f.anchor}
                className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-105">
                  <f.icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="community" className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="ambient-grid relative overflow-hidden rounded-3xl border border-border bg-card p-8 text-center md:p-16">
            <h2 className="mx-auto max-w-2xl text-balance font-heading text-3xl font-bold md:text-5xl">
              Your next gig is waiting.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Join thousands of artists and industry pros building careers on MuGivies. It&apos;s free to start.
            </p>
            <Button render={<Link href="/signup" />} nativeButton={false} size="lg" className="glow-primary mt-8">
              Create your profile
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>{`© ${new Date().getFullYear()} MuGivies. Made for the music community.`}</p>
        </div>
      </footer>
    </div>
  )
}
