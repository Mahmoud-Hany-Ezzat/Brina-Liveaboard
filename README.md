# M/Y Brina 1 website

Website for **M/Y Brina 1**, a 31 m liveaboard dive yacht based in Sharm el Sheikh and run by
Elwasseem Red Sea Liveaboards since 1998. The boat sails the Red Sea's Classic North every Saturday:
Ras Mohammed, the SS Thistlegorm, the Straits of Tiran and the Abu Nuhas wrecks.

This replaces the old WordPress site at [liveaboard-brina1-redsea.com](https://liveaboard-brina1-redsea.com).
It is a fully static site with no CMS and no server, and it ships about 2.5 KB of JavaScript.

## Stack

- [Astro](https://astro.build) with static output
- Hand-written CSS with design tokens in `src/styles/global.css`
- `astro:assets` for responsive WebP images
- Self-hosted fonts: Bricolage Grotesque (headings), Instrument Sans (text), JetBrains Mono (data)
- The departure schedule is read from the office's Google Sheet at build time
- Intended host: Cloudflare Pages (`public/_redirects` maps the old WordPress URLs)

## Getting started

Requires Node.js 22.23 or newer.

```powershell
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the built dist/
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Home: hero, key facts, on-board highlights, dive log, Instagram, next departures |
| `/boat/` | Decks, cabins and deck plan, gallery, what's included, technical specs |
| `/itinerary/` | The Classic North route, area by area |
| `/schedule/` | Departure dates and availability |
| `/contact/` | WhatsApp, email, phone and social channels |
| `/privacy/`, `/terms/` | Legal pages (placeholders) |

## Editing content

Most text lives in data files, so routine changes don't touch the page layouts.

| What | File |
| --- | --- |
| Contact numbers, social links, menu | `src/data/site.ts` |
| Boat specs, cabins, decks, included and extras | `src/data/boat.ts` |
| Itinerary and dive sites | `src/data/itinerary.ts` |
| Instagram tiles on the home page | `src/data/instagram.ts` |
| Schedule loader | `src/lib/schedule.ts` |
| Colours, type and spacing | `src/styles/global.css` |
| Redirects from old WordPress URLs | `public/_redirects` |

Photos go in `src/assets/` and are resized and converted at build time. Raw photos from the client
are kept in `resources/`, which is not committed.

## Design

The palette comes from the ship and the Elwasseem logo:

| Token | Colour | Source |
| --- | --- | --- |
| `--abyss` | `#0B2545` | Logo navy: dark sections and text |
| `--dolphin` | `#1F7FC6` | The logo's dolphins: buttons and markers |
| `--lagoon` | `#3CC4D6` | Red Sea turquoise: highlights on dark sections |
| `--paper` | `#F5F8FA` | White hull: page background |
| `--sand` | `#E6D8BF` | Sinai hills: small accents only |

Scroll reveals, word-by-word headings, count-ups and the depth gauge all run from one small script
in `src/layouts/Base.astro`. Everything stays visible without JavaScript and respects
`prefers-reduced-motion`.

## Schedule

The office keeps editing its existing Google Sheet. At build time the site downloads it as CSV:

- `C` = chartered
- 🅾️ = on hold
- empty = available
- `LOW SEASON` = low-season badge

Only future weeks are shown. If the sheet can't be reached, `src/data/schedule-fallback.csv` is used.
Rebuild the site to pick up sheet changes, for example with a scheduled GitHub Action or a
Cloudflare Pages deploy hook.

To preview with past data:

```powershell
$env:SCHEDULE_FROM = '2025-01-01'; npm run build
```
