import { Home, Calendar, Briefcase, Compass, MessageCircle, Sparkles } from "lucide-react"

export const NAV_LINKS = [
  { href: "/feed", label: "Home", icon: Home },
  { href: "/gigs", label: "Gigs", icon: Calendar },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/studio", label: "MugiAI", icon: Sparkles },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/messages", label: "Messages", icon: MessageCircle },
] as const
