// "Thank You": the homepage after Game Day 2026 (built 2026-12-14). A thank-you
// hero with the grand total and a video from the night, then the food donors,
// the venue and in-kind donors, what the silent auction and swap meet raised,
// every participant by name, where the money goes, and the leadership team.

import {
  ThankYouAuction,
  ThankYouFood,
  ThankYouGillette,
  ThankYouHero,
  ThankYouInKind,
  ThankYouParticipants,
  ThankYouVideo,
} from "@/components/site/ThankYou";
import { Team } from "@/components/site/Team";

export function ThankYou() {
  return (
    <main>
      <ThankYouHero />
      <ThankYouVideo />
      <ThankYouFood />
      <ThankYouInKind />
      <ThankYouAuction />
      <ThankYouParticipants />
      <ThankYouGillette />
      <Team />
    </main>
  );
}
