# Homepage templates

- **Status:** Live. Gameday Week Runup is the live homepage since 2026-11-14. Thank You (2026-12-14) is up for the owner's review at `/templates/thank-you`, to become the homepage once its gaps are filled. Standard Display is saved.
- **Last reviewed:** 2026-12-14 (Thank You template added)
- **Covers:** `src/lib/homeTemplates.ts`, `src/pages/Home.tsx`, `src/pages/Templates.tsx`, `src/pages/homeTemplates/*`, `src/components/site/GamedayRunup.tsx`, `src/components/site/ThankYou.tsx`, `src/lib/donors2026.ts`, `src/lib/prizes.ts`

## Purpose

The homepage changes with the season: a year-round layout most of the year, and
a Game Day layout around the marathon. Templates keep each layout so it can be
put back later (the owner: "we will go back to that when we start working on
next year") instead of being rebuilt from git history.

## Where it lives

- `src/lib/homeTemplates.ts`: the list of templates (name, description, date
  saved, and `sections`, the anchor ids each one has), `ACTIVE_HOME_TEMPLATE`
  (the one the homepage shows), and `homeHasSection` / `homeLinkIsLive`.
- `src/pages/homeTemplates/`: one component per template
  (`StandardDisplay.tsx`, `GamedayWeekRunup.tsx`) and `HomeTemplatePage.tsx`,
  which picks one by slug.
- `src/pages/Home.tsx`: renders the active template, nothing else.
- `src/pages/Templates.tsx`: `/templates` lists every template (like `/email/`
  for emails), with a "Live on the homepage" badge, and `/templates/<slug>`
  previews one under a dark banner. Both call `useNoIndex()`; listed under "For
  the team" in `sitePages.ts`.
- `src/components/site/GamedayRunup.tsx`: the Gameday Week Runup's own
  sections (essentials cards with the "what to bring" note, getting here,
  prize drawings and silent auctions, donation tokens, watch, and Why We Play
  cut to the Victoria's Story button).
- `src/lib/prizes.ts`: drawing times, auction items, what's on the prize tables
  and the donor links, shared by `/prizes` and the Gameday Week Runup.

## How it works

- **Standard Display** is `Home.tsx` exactly as it was on 2026-11-14: Hero,
  Stats (Our Impact), Schedule, TeamIncentives (Earn Donations), WhyWePlay,
  Donors, ActiveRoster, Sponsors (2025), Team.
- **Gameday Week Runup** is the owner's cut of it: `<Hero variant="gameday">`
  (see the gameday-hero-states card: no "Play Games. Heal Kids.", no team photo,
  no incentives chip; Prizes and Parking chips; the countdown disappears when
  the marathon ends; fundraising progress and latest donations kept), then the
  `GamedayRunup` sections, Schedule (with Game Day schedule and event details),
  Victoria's story, Donors (2026), ActiveRoster, Team. No Stats, no
  TeamIncentives, no Sponsors (2025).
- **Dead links are hidden, not broken.** `SiteNav.tsx` drops any `/#anchor`
  link whose anchor isn't in the live template's `sections` (and a dropdown
  left empty), and `sitePages.ts` filters its "Home page sections" list the
  same way. Today that hides "Our Impact" and Sponsors → "Past".
- Templates are layouts, not frozen copies: they share components, so a change
  to `Schedule.tsx` or `Donors.tsx` shows in both.

- **Thank You** (2026-12-14), for after Game Day: `ThankYouHero` (headline and
  the Gameday totals module as "Raised for Gillette Children's"), food donors
  (Placemaker as one card with its five restaurants, what they brought, the
  gigi's dessert note and its video, then Papa Johns and Q's Cue, each with
  theirs). Videos are Drive `/preview` iframes (`DriveVideo`), so each file
  must stay shared "anyone with the link". Then the venue (Improving, its own
  section since the owner's ask of 2026-12-14),
  and in-kind donors with a generic blurb for auction and swap-meet items, the
  auction and swap meet raised (auction = every winning bid in
  `silentAuction.ts`, paid or not; swap meet = `SWAP_MEET_RAISED`), participant
  names live from DonorDrive (no totals, the owner's ask), Gillette, Team. All in
  `src/components/site/ThankYou.tsx`.
- **`src/lib/donors2026.ts`** holds the venue, food and in-kind donor lists,
  shared by `Donors.tsx` and the Thank You page. Its `provided` / `socials` /
  `SWAP_MEET_RAISED` fields, left undefined, render as dashed "To fill in"
  chips (`ToFill`), so a gap shows on the page instead of vanishing. An empty
  `socials: []` means "has none" (Papa Johns). Placemaker's socials are per
  restaurant (`PLACEMAKER_THANKS.socials`, keyed by name), shown under each
  logo tile.

## Decisions and gotchas

- Switching the homepage is one line, `ACTIVE_HOME_TEMPLATE`, plus a push. Keep
  `sections` honest when a template changes, or the nav will hide a link that
  works (or show one that doesn't).
- A new template: add a component in `src/pages/homeTemplates/`, a case in
  `HomeTemplatePage.tsx`, an entry in `HOME_TEMPLATES`, and its slug to
  `HomeTemplateSlug`.
- The Gameday Week Runup copy repeats the Game Day email
  (`email/elnerds-gameday-parking-prizes.html`) and `/parking` by hand; the
  prize facts don't, they come from `src/lib/prizes.ts`.

## Manual steps and open questions

- When to switch back to Standard Display after Game Day week is the owner's
  call (see Open threads in CLAUDE.md).
