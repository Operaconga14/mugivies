import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MessageButton({ targetId }: { targetId: string }) {
  return (
    <Button variant="outline" render={<Link href={`/messages/${targetId}`} />}>
      <MessageCircle className="size-4" />
      Message
    </Button>
  )
}
