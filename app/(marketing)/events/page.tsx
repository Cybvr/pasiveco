import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Events | Pasive",
  description: "Events happening in Lagos on Saturday, 19 December 2026.",
}

const events = [
  "Davido – ORIADÉ: The Residency",
  "BNXN – ICONIQ Fest",
  "Future Fest",
  "ECVerse featuring Bella Shmurda",
  "Street Souk 2026",
  "Foodie in Lagos Festival",
  "GTCO Food & Drink – Holiday Edition",
  "Dance Eko Festival",
  "Aqua Rave",
  "PM2AM × AfroFete: Tropicana",
  "Palmwine Party",
  "OBI & ÀṢẸ",
  "Ball Archive",
  "BYOB",
  "Freekick in the 90s",
  "Festival of African Cuisine",
  "Sweet Corn Festival",
  "Flame and Feast",
  "The Pop-up Market",
  "Made in Nigeria Exhibition",
  "Florian London Pop-up",
  "POC Collective Pop-up Shop",
  "Ewa",
  "ÀANÚ Afro Arts & Sip",
  "Who Gives This Bride?",
  "The Enigma Experience: Peaceful Pandemonium",
  "Optimized Existence – The Gathering",
  "The Link Up",
  "Throne Attitude 4.0",
  "Silent Book Club Lekki",
  "The Noisy Book Club End-of-Year Party",
  "Taku Connect: Maruchibasu",
  "Bowling Experience",
  "Surf Club Tarkwa Bay Beach Party",
  "Tasting with Chef Naomi",
  "Chowdown: Hot and Spicy",
  "Bell's Lux3 Pop-up Party",
  "After Sunset: Beach Rooftop Party",
  "Paradise X: Echoes of Eko",
  "Road Side Party – Ajao Carnival",
  "Jareyy Live in Concert 3.0",
  "Abesan Soundwave II",
  "Awase Feast",
  "District X",
  "Funky Fiesta Boat Cruise",
  "Presken Pool Party",
  "FWS Rave Party",
  "Purple Tape Party",
  "Kryptonite 1.0",
  "Battle of the 80s vs 90s",
  "Locale – UBA",
]

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">December</h1>
      <p className="mt-2 text-muted-foreground">Lagos – Saturday, 19 December 2026</p>

      <table className="mt-8 w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="w-12 py-2 font-semibold">#</th>
            <th className="py-2 font-semibold">Event</th>
          </tr>
        </thead>
        <tbody>
          {events.map((name, i) => (
            <tr key={name} className="border-b last:border-0">
              <td className="py-2 text-muted-foreground">{i + 1}</td>
              <td className="py-2">{name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
