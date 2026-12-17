import Link from "next/link"
import type { Metadata } from "next"
import { CalendarDays, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Events | Pasive",
  description: "Upcoming events from Pasive by VisualCNS, including Detty December.",
}

const events = [
  {
    name: "Detty December",
    when: "December 2026",
    copy: "Our end-of-year events. Full dates, venues and tickets will be posted here soon.",
  },
]

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Events</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Upcoming events</h1>
      <p className="mt-4 max-w-2xl text-base text-muted-foreground">
        See what we have coming up. Check back for dates, venues and ticket links.
      </p>

      <div className="mt-12 grid gap-6">
        {events.map((event) => (
          <div key={event.name} id={event.name.toLowerCase().replace(/\s+/g, "-")} className="rounded-2xl border p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              {event.when}
            </div>
            <h2 className="mt-3 text-2xl font-bold">{event.name}</h2>
            <p className="mt-2 text-muted-foreground">{event.copy}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-3">
        <Button asChild>
          <a href="mailto:info@visualcns.com">
            <Mail className="mr-2 h-4 w-4" />
            Ask about events
          </a>
        </Button>
        <Button asChild variant="outline">
          <Link href="/tickets">Sell your own tickets</Link>
        </Button>
      </div>
    </div>
  )
}
