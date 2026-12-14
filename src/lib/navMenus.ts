// Saved top-nav menus. Each homepage template names the menu it uses (`nav` in
// src/lib/homeTemplates.ts), so switching the live template also switches the
// menu, and rolling back to an older homepage brings its menu back with it.
// Add a menu here rather than editing one another template still uses.
//
// SiteNav.tsx still drops any "/#anchor" link whose section the live template
// lacks (and a dropdown left empty), so a menu never points at nothing.

const HOME = import.meta.env.BASE_URL;

export type NavLink = { href: string; label: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export type NavMenuSlug = "original" | "thank-you";

export type NavMenu = {
  name: string;
  /** When it was saved. */
  savedOn: string;
  items: NavItem[];
};

export const NAV_MENUS: Record<NavMenuSlug, NavMenu> = {
  // The site's menu as it stood through Game Day 2026, used by Standard
  // Display and Gameday Week Runup. Saved unchanged on 2026-12-14 so it can be
  // rolled back to.
  original: {
    name: "Original",
    savedOn: "2026-12-14",
    items: [
      { href: `${HOME}#mission`, label: "Our Impact" },
      {
        label: "Events",
        children: [
          { href: `${HOME}#schedule`, label: "All Events" },
          { href: `${HOME}gameday_events`, label: "Game Day Sign-ups" },
        ],
      },
      { href: `${HOME}#story`, label: "Our Story" },
      {
        label: "Sponsors",
        children: [
          { href: `${HOME}#donors`, label: "Current" },
          { href: `${HOME}#sponsors`, label: "Past" },
        ],
      },
      {
        label: "Team",
        children: [
          { href: `${HOME}#active-roster`, label: "Active Roster" },
          { href: `${HOME}#team`, label: "Leadership" },
        ],
      },
    ],
  },
  // The Thank You homepage's menu (2026-12-14), in the owner's words: a Donors
  // dropdown (Food / Venue / In Kind) and a Team dropdown (Participants /
  // Leadership), each pointing at that page's own sections. No "Our Impact":
  // the total raised is at the top of that page (owner, 2026-12-14).
  "thank-you": {
    name: "Thank You",
    savedOn: "2026-12-14",
    items: [
      {
        label: "Donors",
        children: [
          { href: `${HOME}#food-donors`, label: "Food" },
          { href: `${HOME}#venue`, label: "Venue" },
          { href: `${HOME}#in-kind-donors`, label: "In Kind" },
        ],
      },
      { href: `${HOME}#auction-raised`, label: "Auction" },
      {
        label: "Team",
        children: [
          { href: `${HOME}#participants`, label: "Participants" },
          { href: `${HOME}#team`, label: "Leadership" },
        ],
      },
    ],
  },
};
