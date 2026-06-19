"use client"

import { useEffect } from "react"
import { markNotificationsRead } from "@/lib/actions/notifications"

/** Marks all notifications as read once when the page mounts. */
export function MarkNotificationsRead() {
  useEffect(() => {
    const t = setTimeout(() => {
      markNotificationsRead()
    }, 1200)
    return () => clearTimeout(t)
  }, [])
  return null
}
