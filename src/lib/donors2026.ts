// Game Day 2026's business donors: the venue, the food donors and the in-kind
// donors. One list, shared by the 2026 Donors section (Donors.tsx) and the
// Thank You homepage (ThankYou.tsx), so a name or link is fixed in one place.
//
// The sponsor links on /gameday (`SPONSOR_LINKS` in CommandCenter.tsx) repeat
// the food donors by hand, in the same order; keep them in step.
//
// `provided`, `socials` and `videoId` are only shown on the Thank You page.
// `provided` or `socials` left undefined there shows a "to fill in"
// placeholder, so a gap is visible on the preview rather than silently missing.
// `videoId` is the Google Drive file id of a thank-you video (owner's Drive
// folder "Event Photos 2026"); it plays only while the file is shared "anyone
// with the link" (all three were, 2026-12-14).

import { sponsorLogos } from "./sponsorLogos";

export type SocialLink = { label: "Website" | "Facebook" | "Instagram" | "TikTok" | "X" | "YouTube"; href: string };

/** The Game Day venue: a donation too, and a big one. The logo is the link. */
export const VENUE = {
  name: "Improving",
  href: "https://www.improving.com/",
  logo: sponsorLogos.improving,
};

export type FoodDonor = {
  name: string;
  /** Short line under the name on the Donors section. */
  note: string;
  href: string;
  logo: string;
  logoClass: string;
  /** What they brought on Game Day, for the Thank You page: one line, or
   *  several shown as a list. */
  provided?: string[];
  /** A thank-you video on Google Drive (file id). */
  videoId?: string;
  /** Their socials, for the Thank You page (their site is `href`). */
  socials?: SocialLink[];
};

/** Placemaker Hospitality's food donation. Of its restaurants only gigi's cafe
 *  donated food (owner, 2026-12-14), so the Thank You page thanks gigi's, "by
 *  Placemaker Hospitality", with socials for both. */
export const PLACEMAKER_THANKS: {
  /** The restaurant that donated, by its name in placemakerRestaurants.ts. */
  restaurant: string;
  provided?: string[];
  extra?: string;
  videoId?: string;
  /** The restaurant's socials (its site comes from placemakerRestaurants.ts). */
  socials?: SocialLink[];
  /** Placemaker Hospitality's own site and socials. */
  placemakerLinks?: SocialLink[];
} = {
  restaurant: "gigi’s cafe",
  // The owner's list, 2026-12-14.
  provided: [
    "Two wrap and sandwich platters (vegetarian, vegan, turkey and chicken Caesar)",
    "A deli legume salad and a simple salad",
    "Three pies: Apple Streusel, Pumpkin and Key Lime",
    "Five dozen cookies (regular, gluten-free and vegan)",
  ],
  // The owner, 2026-12-14: the desserts got left behind in a mixup, and gigi's
  // took them to Gillette instead.
  extra:
    "Thanks to a mixup on our end, the desserts got left behind. gigi’s cafe was awesome enough to take them over to the hard-working doctors at Gillette Children’s instead, as a sweet thank-you for everything they do.",
  videoId: "1Jvzv99yR0Tdc0Clg2hUK44jfDfLTwwMy", // Gigis_Thank_You.mp4 (owner, 2026-12-14)
  socials: [{ label: "Facebook", href: "https://www.facebook.com/gigisuptown/" }],
  // Their site only: no socials (owner, 2026-12-14).
  placemakerLinks: [{ label: "Website", href: "https://placemakerhospitality.com/" }],
};

// The restaurants feeding the room on Game Day, apart from Placemaker's, which
// are a carousel of their own (`PlacemakerCarouselRow`), listed first.
export const FOOD_DONORS: FoodDonor[] = [
  {
    name: "Papa Johns Roseville",
    note: "Pizza · Roseville",
    href: "https://locations.papajohns.com/united-states/mn/55113/roseville/1133-larpenteur-ave-w",
    logo: sponsorLogos.papaJohns,
    logoClass: "h-7 w-auto",
    provided: ["40 pepperoni and cheese pizzas that kept us going all night long."],
    // Papa_Johns_Thank_You_Trim, a Google Vids file; Drive's /preview player
    // plays it like an mp4 (owner, 2026-12-14).
    videoId: "1y5m1MOEcEEAIfH4cdC2Zlw7xeiq5u5dCCM5BI8ZHZcE",
    // None: the store has no socials of its own (owner, 2026-12-14).
    socials: [],
  },
  {
    name: "Q’s Cue",
    note: "BBQ catering · Woodbury · Veteran-owned",
    href: "https://www.facebook.com/profile.php?id=61563508501022",
    logo: sponsorLogos.qsCue,
    logoClass: "size-11 rounded-full",
    provided: ["A huge pulled pork shoulder, with sauce and Hawaiian buns."],
    videoId: "1sJxwBH8u6V2NCuDLcuNXw8-CilsV4CuN",
    socials: [{ label: "Facebook", href: "https://www.facebook.com/profile.php?id=61563508501022" }],
  },
];

// A business donor can carry a logo and a link to its site; it then gets the
// same logo-box row as the food donors.
export const IN_KIND_DONORS: { name: string; href?: string; note?: string; logo?: string }[] = [
  {
    name: "Mirage Makes",
    note: "Donation tokens",
    href: "https://miragemakes.com/",
    logo: sponsorLogos.mirageMakes,
  },
  {
    name: "Level Up Games",
    note: "Signed Avengers poster",
    href: "https://www.levelupshoponline.com/",
    logo: sponsorLogos.levelUp,
  },
  {
    name: "Source Comics & Games",
    note: "Gift certificates",
    href: "https://sourcecomicsandgames.com/",
    logo: sponsorLogos.sourceComicsAndGames,
  },
  { name: "Mike Hochscheidt - Miniatures" },
  { name: "Mike Smith - Board Games" },
];

/** What the swap meet raised, in dollars (owner, 2026-12-14). */
export const SWAP_MEET_RAISED: number | undefined = 125;
