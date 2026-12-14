// Modules: self-contained pieces of a page (a card, a strip, a block) saved so
// they can be dropped onto any page later. /modules shows every one of them
// at once, live (src/pages/Modules.tsx). Homepage templates are whole-page
// layouts (homeTemplates.ts); modules are the parts.
//
// A new module: a component in src/components/modules/, a case in
// ModulePreview.tsx, an entry here, and its slug in SiteModuleSlug.

export type SiteModuleSlug =
  | "extra-life-page-donation-totals"
  | "gameday-totals"
  | "thank-you-hero"
  | "thank-you-food-donors"
  | "thank-you-venue"
  | "thank-you-in-kind-donors"
  | "thank-you-auction-raised"
  | "thank-you-participants"
  | "thank-you-gillette";

export type SiteModule = {
  slug: SiteModuleSlug;
  name: string;
  /** What it shows and where its data comes from, for /modules. */
  description: string;
  /** When it was saved as a module. */
  savedOn: string;
  /** The component, and how to put it on a page. */
  source: string;
  usage: string;
  /** Where the site shows it (or the same thing) today. */
  usedOn: string;
  /** "card" previews at a card's width (max-w-2xl); "wide" uses the full width. */
  width: "card" | "wide";
};

export const SITE_MODULES: SiteModule[] = [
  {
    slug: "extra-life-page-donation-totals",
    name: "Extra Life Page donation totals",
    description:
      "The team's Team Total, Goal and Participants with the progress bar, read live from our Extra Life team page. Shows a placeholder while it loads and a link to the team page if Extra Life can't be reached, never a $0.",
    savedOn: "2026-11-15",
    source: "src/components/modules/ExtraLifeDonationTotals.tsx",
    usage: "<ExtraLifeDonationTotals /> (optional: label, refreshMs)",
    usedOn: "Only here since 2026-11-15, when Gameday totals took its place under the homepage countdown, in the roster section and on the Command Center.",
    width: "card",
  },
  {
    slug: "gameday-totals",
    name: "Gameday totals",
    description:
      "One grand total for the event: our Extra Life team page (live) plus the money raised that isn't on that page, with each part listed underneath. Each extra line in src/lib/gamedayTotals.ts is a typed-in amount, a live running total of another Extra Life page's gifts since a date (New leadership additions is Pam's page since Nov 13), a typed amount that shrinks as its gifts are entered on Extra Life (Chips, Donation matching), or the silent auction's unpaid winning bids, each coming off as its payment is found (see /silent-auction). The total only shows once every live figure has loaded.",
    savedOn: "2026-11-15",
    source: "src/components/modules/GamedayTotals.tsx, amounts in src/lib/gamedayTotals.ts",
    usage: "<GamedayTotals /> (optional: label, items, refreshMs, children)",
    usedOn: "Under the homepage countdown, at the top of the roster section, and on the Command Center (/gameday) beside the latest donations.",
    width: "card",
  },
  {
    slug: "thank-you-hero",
    name: "Thank you hero",
    description:
      `The big "Thank you!" header with the intro line and the Gameday totals card as "Raised for Gillette Children's".`,
    savedOn: "2026-12-14",
    source: "src/components/modules/ThankYou.tsx",
    usage: "<ThankYouHero />",
    usedOn: "The Thank You homepage, live since 2026-12-14 (template: /templates/thank-you).",
    width: "wide",
  },
  {
    slug: "thank-you-food-donors",
    name: "Food donors",
    description:
      `"You fed us for 24 hours": a card per food donor with what they brought, their thank-you video (Drive) and links to their site and socials. gigi's cafe is shown "by Placemaker Hospitality". Data in src/lib/donors2026.ts.`,
    savedOn: "2026-12-14",
    source: "src/components/modules/ThankYou.tsx",
    usage: "<ThankYouFood />",
    usedOn: "The Thank You homepage, live since 2026-12-14 (template: /templates/thank-you).",
    width: "wide",
  },
  {
    slug: "thank-you-venue",
    name: "Venue",
    description:
      `"Our home for 24 hours": Improving's logo, link and a thank-you line.`,
    savedOn: "2026-12-14",
    source: "src/components/modules/ThankYou.tsx",
    usage: "<ThankYouVenue />",
    usedOn: "The Thank You homepage, live since 2026-12-14 (template: /templates/thank-you).",
    width: "wide",
  },
  {
    slug: "thank-you-in-kind-donors",
    name: "In-kind donors",
    description:
      "A generic thank-you for prize, auction and swap meet items, then the businesses and friends who donated, with logos and links. Data in src/lib/donors2026.ts.",
    savedOn: "2026-12-14",
    source: "src/components/modules/ThankYou.tsx",
    usage: "<ThankYouInKind />",
    usedOn: "The Thank You homepage, live since 2026-12-14 (template: /templates/thank-you).",
    width: "wide",
  },
  {
    slug: "thank-you-auction-raised",
    name: "Silent auction & swap meet raised",
    description:
      "Three figures: every winning bid in src/lib/silentAuction.ts, the swap meet (SWAP_MEET_RAISED in donors2026.ts) and the two together.",
    savedOn: "2026-12-14",
    source: "src/components/modules/ThankYou.tsx",
    usage: "<ThankYouAuction />",
    usedOn: "The Thank You homepage, live since 2026-12-14 (template: /templates/thank-you).",
    width: "wide",
  },
  {
    slug: "thank-you-participants",
    name: "Participants",
    description:
      "Every participant on our Extra Life team by name and avatar, read live from DonorDrive, with no totals.",
    savedOn: "2026-12-14",
    source: "src/components/modules/ThankYou.tsx",
    usage: "<ThankYouParticipants />",
    usedOn: "The Thank You homepage, live since 2026-12-14 (template: /templates/thank-you).",
    width: "wide",
  },
  {
    slug: "thank-you-gillette",
    name: "Where the money goes",
    description:
      "Gillette Children’s logo, one line on where the money goes, and buttons to our team page and Gillette’s site.",
    savedOn: "2026-12-14",
    source: "src/components/modules/ThankYou.tsx",
    usage: "<ThankYouGillette />",
    usedOn: "The Thank You homepage, live since 2026-12-14 (template: /templates/thank-you).",
    width: "wide",
  },
];

export function getSiteModule(slug: string): SiteModule | undefined {
  return SITE_MODULES.find((m) => m.slug === slug);
}
