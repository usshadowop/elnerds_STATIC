# Stream

Twitch / OBS overlays, made from the same brand as the site (Nunito, the
`src/styles.css` palette, the team logo) and the sponsor logos in
`2026_sponsors/`.

| Source | Makes | What |
| --- | --- | --- |
| `placemaker-frame.html` | `placemaker-frame.png` | Thanks Placemaker Hospitality and its five restaurants (Barbette, Book Club, Bread & Pickle, Pat's Tap, gigi's cafe) for the Game Day 2026 food |

Each frame is 1920×1080 with a transparent 16:9 window, 1408×792 at (32, 32),
top left. Everything else is opaque.

## Using it in OBS

1. Add the game or camera as a source and size it to the window: Transform →
   Edit Transform, position **32, 32**, size **1408 × 792**.
2. Add an **Image** source with `placemaker-frame.png` and put it **above** the
   game source in the list.

## Re-rendering

Edit the HTML, then:

```bash
node branding/stream/render.cjs branding/stream/placemaker-frame.html branding/stream/placemaker-frame.png
```

`render.cjs` screenshots the page with Playwright's Chromium and keeps the
background transparent. The page loads its logos straight from
`2026_sponsors/` and `src/assets/logos/`, and Nunito from `branding/print/assets/`,
so open it from inside the repo.

The food listed on the Placemaker frame came from the owner (2026-12-14):
two wrap/sandwich platters (vegetarian, vegan, turkey, chicken Caesar), deli
legume salad and a simple salad, three pies (apple streusel, pumpkin, key
lime) and five dozen cookies.
