import { formatDistanceToNowStrict } from "date-fns"

export function timeAgo(date: string | Date): string {
  try {
    return formatDistanceToNowStrict(new Date(date), { addSuffix: true })
  } catch {
    return ""
  }
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

const CURRENCY_SYMBOL: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  NGN: "₦",
  CAD: "$",
  AUD: "$",
}

export function formatMoney(amount: number, currency = "USD"): string {
  const symbol = CURRENCY_SYMBOL[currency] ?? ""
  return `${symbol}${amount.toLocaleString()}`
}

export function formatPayRange(
  min: number | null,
  max: number | null,
  currency = "USD",
): string | null {
  if (min == null && max == null) return null
  if (min != null && max != null)
    return `${formatMoney(min, currency)} – ${formatMoney(max, currency)}`
  if (min != null) return `From ${formatMoney(min, currency)}`
  return `Up to ${formatMoney(max!, currency)}`
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()
}
