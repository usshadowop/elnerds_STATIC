// The Thank You homepage's own sections (src/pages/homeTemplates/ThankYou.tsx),
// for after Game Day 2026: a thank-you hero with the grand total, the food
// donors (what each brought, their thank-you video and where to find them), the venue, the in-kind
// donors, what the silent auction and swap meet raised, and every participant
// by name.
//
// The donor facts come from src/lib/donors2026.ts (shared with Donors.tsx), the
// auction from src/lib/silentAuction.ts and the names live from DonorDrive.
// Anything not known yet renders as a dashed "To fill in" chip (`ToFill`) so a
// gap shows on the preview; fill the data file and it goes away.

import type { ReactNode } from "react";
import { ArrowUpRight, Building2, Gavel, Heart, Package, Repeat, UtensilsCrossed } from "lucide-react";

import { GamedayTotals } from "@/components/modules/GamedayTotals";
import { useExtraLifeTeam } from "@/hooks/useExtraLifeTeam";
import { money } from "@/lib/donationFormat";
import {
  FOOD_DONORS,
  IN_KIND_DONORS,
  PLACEMAKER_THANKS,
  SWAP_MEET_RAISED,
  VENUE,
  type SocialLink,
} from "@/lib/donors2026";
import { PLACEMAKER_NAME, PLACEMAKER_RESTAURANTS } from "@/lib/placemakerRestaurants";
import { AUCTION_WINS } from "@/lib/silentAuction";
import { sponsorLogos } from "@/lib/sponsorLogos";

const TEAM_PAGE_URL = "https://www.extra-life.org/team/73600";
const GILLETTE_URL = "https://www.gillettechildrens.org/";

/** Every winning bid on the sheets, paid or not: what the auction raised. */
const AUCTION_RAISED = AUCTION_WINS.reduce((c, w) => c + Math.round(w.amount * 100), 0) / 100;

function SectionHead({ eyebrow, title, className, children }: { eyebrow: string; title: string; className: string; children?: ReactNode }) {
  return (
    <div className="mb-10 text-center">
      <p className={`mb-3 text-[10px] font-extrabold uppercase tracking-[0.3em] ${className}`}>{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">{title}</h2>
      {children && <p className="mx-auto mt-4 max-w-2xl text-base text-ink-soft sm:text-lg">{children}</p>}
    </div>
  );
}

/** A fact we don't have yet. Shows on the page so the gap can't be missed. */
function ToFill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-md border-2 border-dashed border-magenta/50 bg-magenta-soft px-2 py-0.5 text-xs font-bold text-magenta">
      To fill in: {children}
    </span>
  );
}

function Socials({ links, site, siteLabel = "Website" }: { links?: SocialLink[]; site?: string; siteLabel?: string }) {
  const all = [...(site && !links?.some((l) => l.href === site) ? [{ label: siteLabel, href: site }] : []), ...(links ?? [])];
  if (all.length === 0 && links !== undefined) return null;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {all.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1 rounded-full border border-gold/40 bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink transition-colors hover:border-gold hover:text-gold"
        >
          {l.label}
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
      {links === undefined && <ToFill>socials</ToFill>}
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

export function ThankYouHero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pt-14 pb-16 sm:px-6 lg:pt-20 lg:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 0%, var(--color-teal-soft), transparent 70%), radial-gradient(40% 40% at 10% 20%, var(--color-magenta-soft), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-magenta-soft px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-magenta">
          <Heart className="size-3.5 fill-current" /> Game Day 2026
        </p>
        <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
          Thank <span className="text-teal">you!</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">
          To all of our sponsors and participants listed below, we want to give a huge thank you for helping us raise
          money for Gillette Children&rsquo;s this year.
        </p>
        <div className="mx-auto mt-10 max-w-md">
          <GamedayTotals label="Raised for Gillette Children's" />
        </div>
      </div>
    </section>
  );
}

// ── Food donors ──────────────────────────────────────────────────────────────

function FoodCard({ logo, logoClass, name, href, provided, videoId, children }: { logo: ReactNode; logoClass?: string; name: string; href: string; provided?: string[]; videoId?: string; children?: ReactNode }) {
  return (
    <article className="flex flex-col rounded-3xl border border-line bg-cream p-7 shadow-[var(--shadow-soft)] sm:p-8">
      <div className={`mb-5 flex h-20 items-center ${logoClass ?? ""}`}>{logo}</div>
      <h3 className="font-display text-2xl font-extrabold text-ink">
        <a href={href} target="_blank" rel="noreferrer" className="underline decoration-gold/40 decoration-2 underline-offset-4 hover:text-gold">
          {name}
        </a>
      </h3>
      <div className="mt-3 text-base text-ink-soft">
        <Provided items={provided} what="what they provided" />
      </div>
      {children}
      {videoId && <DriveVideo id={videoId} title={`Thank you, ${name}`} />}
    </article>
  );
}

export function ThankYouFood() {
  return (
    <section id="food-donors" className="bg-paper px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead eyebrow="Food donors" title="You fed us for 24 hours" className="text-gold">
          Gamers run on food, and these restaurants kept the whole room going from breakfast to the small hours. Please
          give them some love: visit, order, follow and tell them Extra Life Nerds sent you.
        </SectionHead>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Placemaker: one card for the group, its five restaurants inside. */}
          <article className="rounded-3xl border border-line bg-cream p-7 shadow-[var(--shadow-soft)] sm:p-8 md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-white">
                <UtensilsCrossed className="size-5" />
              </span>
              <h3 className="font-display text-2xl font-extrabold text-ink">{PLACEMAKER_NAME}</h3>
            </div>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <div className="text-base text-ink-soft">
                <Provided items={PLACEMAKER_THANKS.provided} what="what Placemaker’s restaurants provided" />
                {PLACEMAKER_THANKS.extra && (
                  <p className="mt-5 rounded-2xl border border-gold/30 bg-gold-soft p-4 text-sm text-ink">{PLACEMAKER_THANKS.extra}</p>
                )}
              </div>
              {PLACEMAKER_THANKS.videoId && (
                <div className="-mt-6">
                  <DriveVideo id={PLACEMAKER_THANKS.videoId} title={`Thank you, ${PLACEMAKER_NAME}`} />
                </div>
              )}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {PLACEMAKER_RESTAURANTS.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-white p-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
                  >
                    <span className="grid h-16 w-full place-items-center">
                      <img src={r.logo} alt="" className="max-h-16 max-w-full object-contain" />
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-ink group-hover:text-gold">
                      {r.name}
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </a>
                  {PLACEMAKER_THANKS.socials[r.name]?.length ? (
                    <div className="mt-2 flex flex-wrap justify-center gap-2">
                      {PLACEMAKER_THANKS.socials[r.name].map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${r.name} on ${l.label}`}
                          className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-ink hover:border-gold hover:text-gold"
                        >
                          {l.label}
                          <ArrowUpRight className="size-3" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
            {PLACEMAKER_RESTAURANTS.some((r) => !(r.name in PLACEMAKER_THANKS.socials)) && (
              <div className="mt-4">
                <ToFill>
                  socials for{" "}
                  {PLACEMAKER_RESTAURANTS.filter((r) => !(r.name in PLACEMAKER_THANKS.socials))
                    .map((r) => r.name)
                    .join(", ")}
                </ToFill>
              </div>
            )}
          </article>

          {FOOD_DONORS.map((d) => (
            <FoodCard
              key={d.name}
              name={d.name}
              href={d.href}
              provided={d.provided}
              videoId={d.videoId}
              logo={<img src={d.logo} alt={d.name} className={`object-contain ${d.logoClass === "h-7 w-auto" ? "h-12 w-auto" : "size-20 rounded-full"}`} />}
            >
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-ink-soft">{d.note}</p>
              <Socials links={d.socials} site={d.href} />
            </FoodCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Venue ────────────────────────────────────────────────────────────────────

export function ThankYouVenue() {
  return (
    <section id="venue" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHead eyebrow="Our venue" title="Our home for 24 hours" className="text-purple" />
        <article className="flex flex-col items-center gap-6 rounded-3xl border border-line bg-cream p-8 text-center shadow-[var(--shadow-soft)] sm:p-10">
          <span className="grid size-12 place-items-center rounded-full bg-purple text-white">
            <Building2 className="size-6" />
          </span>
          <a href={VENUE.href} target="_blank" rel="noreferrer" aria-label={`${VENUE.name} (opens their site)`} className="group inline-flex items-center gap-3 text-purple hover:text-magenta">
            <img src={VENUE.logo} alt={VENUE.name} className="h-16 w-auto object-contain sm:h-20" />
            <ArrowUpRight className="size-7 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <p className="max-w-2xl text-base text-ink-soft sm:text-lg">
            {VENUE.name} opened its doors to us for the whole marathon. Thank you for the space, the power and the patience.
          </p>
        </article>
      </div>
    </section>
  );
}

// ── In-kind donors ───────────────────────────────────────────────────────────

export function ThankYouInKind() {
  return (
    <section id="in-kind-donors" className="bg-paper px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead eyebrow="In-kind donors" title="The prizes, the auction and the swap meet" className="text-orange">
          To everyone who gave something for the prize tables, the silent auction or the swap meet: games, art, jewelry,
          tickets, gift cards, collectibles and more. Every item turned into money for the kids, and plenty of them went
          home with someone who&rsquo;ll love them. Thank you.
        </SectionHead>

        <div>

          <article className="rounded-3xl border border-line bg-cream p-8 shadow-[var(--shadow-soft)]">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange text-white">
                <Package className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-extrabold text-ink">Businesses and friends who donated</h3>
                <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Goods &amp; services</p>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {IN_KIND_DONORS.map((d) => (
                <li key={d.name} className="flex items-center gap-3 border-l-2 border-orange/50 pl-3">
                  {d.logo && (
                    <span className="grid h-12 w-20 shrink-0 place-items-center sm:w-24">
                      <img src={d.logo} alt="" className="h-9 w-auto object-contain" />
                    </span>
                  )}
                  <span className="min-w-0">
                    {d.href ? (
                      <a href={d.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-sm font-bold text-ink underline decoration-orange/40 decoration-2 underline-offset-4 hover:text-orange">
                        {d.name}
                        <ArrowUpRight className="size-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-sm font-bold text-ink">{d.name}</span>
                    )}
                    {d.note && <span className="block text-xs font-bold uppercase tracking-widest text-ink-soft">{d.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              And to everyone who dropped off something for the auction or the swap meet without leaving a name: you know
              who you are, and so do the kids at Gillette.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

// ── Auction + swap meet total ────────────────────────────────────────────────

function Stat({ icon: Icon, label, children, tone }: { icon: typeof Gavel; label: string; children: ReactNode; tone: string }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-7 text-center shadow-[var(--shadow-soft)]">
      <span className={`mx-auto grid size-12 place-items-center rounded-full ${tone}`}>
        <Icon className="size-6" />
      </span>
      <p className="mt-4 text-xs font-extrabold uppercase tracking-widest text-ink-soft">{label}</p>
      <div className="mt-2 font-display text-4xl font-extrabold tabular-nums text-ink">{children}</div>
    </div>
  );
}

export function ThankYouAuction() {
  const combined = SWAP_MEET_RAISED === undefined ? undefined : AUCTION_RAISED + SWAP_MEET_RAISED;
  return (
    <section id="auction-raised" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHead eyebrow="Silent auction & swap meet" title="Your stuff raised real money" className="text-teal">
          Every bid and every swap went straight to Gillette Children&rsquo;s. Here&rsquo;s what the donated items brought in.
        </SectionHead>
        <div className="grid gap-6 sm:grid-cols-3">
          <Stat icon={Gavel} label="Silent auction" tone="bg-teal-soft text-teal">
            {money(AUCTION_RAISED)}
          </Stat>
          <Stat icon={Repeat} label="Swap meet" tone="bg-orange-soft text-orange">
            {SWAP_MEET_RAISED === undefined ? <ToFill>swap meet total</ToFill> : money(SWAP_MEET_RAISED)}
          </Stat>
          <Stat icon={Heart} label="Together" tone="bg-magenta-soft text-magenta">
            {combined === undefined ? <ToFill>once the swap meet is in</ToFill> : money(combined)}
          </Stat>
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">
          {AUCTION_WINS.length} auction lots, from a signed <em>Avengers</em> poster to a year&rsquo;s supply of candied bacon.
        </p>
      </div>
    </section>
  );
}

// ── Participants ─────────────────────────────────────────────────────────────

export function ThankYouParticipants() {
  const { participants, team, isLoading, error } = useExtraLifeTeam();
  const names = [...participants].sort((a, b) => a.displayName.localeCompare(b.displayName));

  return (
    <section id="participants" className="bg-paper px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead eyebrow="Our participants" title="Everyone who played for the kids" className="text-purple">
          Thank you to every gamer who signed up, rallied their friends and family, and stayed up way too late.
          {team ? ` All ${team.numParticipants} of you.` : ""}
        </SectionHead>

        {isLoading ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <li key={i} className="h-12 animate-pulse rounded-2xl bg-line/60" />
            ))}
          </ul>
        ) : error || names.length === 0 ? (
          <p className="text-center text-sm font-bold text-ink-soft">
            See everyone on{" "}
            <a href={TEAM_PAGE_URL} target="_blank" rel="noreferrer" className="text-teal underline underline-offset-2">
              our Extra Life team page
            </a>
            .
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {names.map((p) => (
              <li key={p.participantID} className="flex items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3">
                <img src={p.avatarImageURL} alt="" className="size-8 shrink-0 rounded-full border border-line object-cover" />
                <span className="min-w-0 truncate text-sm font-bold text-ink">{p.displayName}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

// ── Where the money goes ─────────────────────────────────────────────────────

export function ThankYouGillette() {
  return (
    <section id="gillette" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <img src={sponsorLogos.gilletteChildrens} alt="Gillette Children's" className="h-14 w-auto object-contain" />
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Every dollar heals kids</h2>
        <p className="max-w-2xl text-base text-ink-soft sm:text-lg">
          Everything raised goes through Extra Life and Children&rsquo;s Miracle Network Hospitals to Gillette
          Children&rsquo;s in St. Paul, which cares for kids with complex disabilities and rare conditions.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={TEAM_PAGE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-teal-bright">
            Our team page <ArrowUpRight className="size-4" />
          </a>
          <a href={GILLETTE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-ink hover:border-teal hover:text-teal">
            About Gillette <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}


// ── Thank-you videos ─────────────────────────────────────────────────────────

/** A Google Drive video, through Drive's embeddable /preview player. */
function DriveVideo({ id, title }: { id: string; title: string }) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-ink">
      <div className="relative aspect-video w-full">
        <iframe
          src={`https://drive.google.com/file/d/${id}/preview`}
          title={title}
          allow="autoplay; fullscreen"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 size-full border-0"
        />
      </div>
    </div>
  );
}

function Provided({ items, what }: { items?: string[]; what: string }) {
  if (!items?.length) return <ToFill>{what}</ToFill>;
  if (items.length === 1) return <p>{items[0]}</p>;
  return (
    <ul className="space-y-1.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
          {i}
        </li>
      ))}
    </ul>
  );
}
