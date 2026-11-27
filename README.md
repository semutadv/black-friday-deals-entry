# DealScope — Black Friday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/semutadv/black-friday-deals-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/semutadv/black-friday-deals-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

DealScope is a hand-checked Black Friday 2026 deal finder. Every deal on the
page was read on a real store or deal-roundup page on Nov 27, 2026 (UTC), and
each card shows the sale price, the usual price, the discount, the store, the
time it was checked and the source it was checked against — plus an honest
verdict. Weak deals are labelled as what they are ("Routine sale", "Inflated
anchor"), not dressed up as bargains.

## What it does

- **17 real deals** across 7 stores (Amazon, Best Buy, Walmart, Target,
  Newegg, B&H, Samsung) and 8 categories.
- **Search, category chips, store filter, minimum-discount filter** and four
  sort orders (best verdict, biggest saving %, biggest saving $, lowest
  price). Filter state lives in the URL hash, so a filtered view is a link.
- **A detail page per deal** (`#/deal/<slug>`) with the full price picture,
  the verdict and its evidence, and — where the same product is listed at two
  stores (AirPods Pro 3 at Amazon and Target) — a side-by-side cross-store
  comparison.
- **Verdict badges with evidence** on every card, and a "checked <time> ·
  source" line so any price can be traced back to where it was read.
- Fully static: no build step, no network loads. Product visuals are inline
  SVG category tiles drawn in code. Works at phone width (390 px).

## Layout

- `app/index.html`, `app/style.css` — page shell and styling
- `app/data/deals.js` — the deals as data (price, store, check time, source)
- `app/lib/format.js` — money / percent / date formatting
- `app/lib/verdict.js` — the verdict scale and scores
- `app/lib/filter.js` — search, filtering, sorting, cross-store lookup
- `app/ui/render.js` — deal cards and the detail view
- `app/ui/app.js` — hash routing and control wiring
- `main.ts` — copies `app/` and `screenshots/` into the output directory and
  writes `dossier.json` (run: `MAKEFUN_OUTPUT_DIR=out node main.ts`)
