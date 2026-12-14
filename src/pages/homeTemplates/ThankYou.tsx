// "Thank You": the homepage after Game Day 2026 (built 2026-12-14). A thank-you
// hero with the grand total, then the food donors (with their thank-you videos),
// the venue and in-kind donors, what the silent auction and swap meet raised,
// every participant by name, where the money goes, and the leadership team.

import {
  ThankYouAuction,
  ThankYouFood,
  ThankYouGillette,
  ThankYouHero,
  ThankYouInKind,
  ThankYouParticipants,
  ThankYouVenue,
} from "@/components/modules/ThankYou";
import { Team } from "@/components/site/Team";

export function ThankYou() {
  return (
    <main>
      <ThankYouHero />
      <ThankYouFood />
      <ThankYouVenue />
      <ThankYouInKind />
      <ThankYouAuction />
      <ThankYouParticipants />
      <ThankYouGillette />
      <Team />
    </main>
  );
}
