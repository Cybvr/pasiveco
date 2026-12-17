import type { Metadata } from "next"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Events | Pasive",
  description: "Events happening in Lagos on Saturday, 19 December 2026.",
}

type EventRow = { name: string; date: string; url?: string }

const events: EventRow[] = [
  { name: "Davido – ORIADÉ: The Residency", date: "17–19 Dec" },
  { name: "BNXN – ICONIQ Fest", date: "19–23 Dec", url: "https://iconiqfest.com" },
  { name: "Future Fest", date: "Sat 19 Dec" },
  { name: "ECVerse featuring Bella Shmurda", date: "Sat 19 Dec" },
  { name: "Street Souk 2026", date: "Sat 19 Dec", url: "https://streetsouk.com" },
  { name: "Foodie in Lagos Festival", date: "Sat 19 Dec", url: "https://foodieinlagos.com" },
  { name: "GTCO Food & Drink – Holiday Edition", date: "Sat 19 Dec" },
  { name: "Dance Eko Festival", date: "Sat 19 Dec" },
  { name: "Aqua Rave", date: "Sat 19 Dec" },
  { name: "PM2AM × AfroFete: Tropicana", date: "Sat 19 Dec" },
  { name: "Palmwine Party", date: "Sat 19 Dec" },
  { name: "OBI & ÀṢẸ", date: "Sat 19 Dec" },
  { name: "Ball Archive", date: "Sat 19 Dec" },
  { name: "BYOB", date: "Sat 19 Dec" },
  { name: "Freekick in the 90s", date: "Sat 19 Dec" },
  { name: "Festival of African Cuisine", date: "Sat 19 Dec" },
  { name: "Sweet Corn Festival", date: "Sat 19 Dec" },
  { name: "Flame and Feast", date: "Sat 19 Dec" },
  { name: "The Pop-up Market", date: "Sat 19 Dec" },
  { name: "Made in Nigeria Exhibition", date: "19–20 Dec" },
  { name: "Florian London Pop-up", date: "Sat 19 Dec" },
  { name: "POC Collective Pop-up Shop", date: "Sat 19 Dec" },
  { name: "Ewa", date: "Sat 19 Dec" },
  { name: "ÀANÚ Afro Arts & Sip", date: "Sat 19 Dec" },
  { name: "Who Gives This Bride?", date: "Sat 19 Dec" },
  { name: "The Enigma Experience: Peaceful Pandemonium", date: "Sat 19 Dec" },
  { name: "Optimized Existence – The Gathering", date: "Sat 19 Dec" },
  { name: "The Link Up", date: "Sat 19 Dec" },
  { name: "Throne Attitude 4.0", date: "Sat 19 Dec" },
  { name: "Silent Book Club Lekki", date: "Sat 19 Dec" },
  { name: "The Noisy Book Club End-of-Year Party", date: "Sat 19 Dec" },
  { name: "Taku Connect: Maruchibasu", date: "Sat 19 Dec" },
  { name: "Bowling Experience", date: "Sat 19 Dec" },
  { name: "Surf Club Tarkwa Bay Beach Party", date: "Sat 19 Dec" },
  { name: "Tasting with Chef Naomi", date: "Sat 19 Dec" },
  { name: "Chowdown: Hot and Spicy", date: "Sat 19 Dec" },
  { name: "Bell's Lux3 Pop-up Party", date: "Sat 19 Dec" },
  { name: "After Sunset: Beach Rooftop Party", date: "Sat 19 Dec" },
  { name: "Paradise X: Echoes of Eko", date: "Sat 19 Dec" },
  { name: "Road Side Party – Ajao Carnival", date: "Sat 19 Dec" },
  { name: "Jareyy Live in Concert 3.0", date: "Sat 19 Dec" },
  { name: "Abesan Soundwave II", date: "Sat 19 Dec" },
  { name: "Awase Feast", date: "Sat 19 Dec" },
  { name: "District X", date: "Sat 19 Dec" },
  { name: "Funky Fiesta Boat Cruise", date: "Sat 19 Dec" },
  { name: "Presken Pool Party", date: "Sat 19 Dec" },
  { name: "FWS Rave Party", date: "Sat 19 Dec" },
  { name: "Purple Tape Party", date: "Sat 19 Dec" },
  { name: "Kryptonite 1.0", date: "Sat 19 Dec" },
  { name: "Battle of the 80s vs 90s", date: "Sat 19 Dec" },
  { name: "Locale – UBA", date: "Sat 19 Dec" },
]

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">December</h1>
      <p className="mt-2 text-muted-foreground">Lagos – Saturday, 19 December 2026</p>

      <table className="mt-8 w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 font-semibold">Event</th>
            <th className="py-2 pr-4 font-semibold whitespace-nowrap">Date</th>
            <th className="py-2"><span className="sr-only">Link</span></th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.name} className="border-b last:border-0">
              <td className="py-3 pr-4">{event.name}</td>
              <td className="py-3 pr-4 whitespace-nowrap text-muted-foreground">{event.date}</td>
              <td className="py-3 text-right">
                {event.url && (
                  <Button asChild size="sm" variant="outline">
                    <a href={event.url} target="_blank" rel="noreferrer">Visit</a>
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
