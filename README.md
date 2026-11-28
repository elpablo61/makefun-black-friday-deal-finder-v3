[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/elpablo61/makefun-black-friday-deal-finder-v3/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Entries](https://make.fun/badge/black-friday-deal-finder-01/elpablo61/makefun-black-friday-deal-finder-v3/entries.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/elpablo61/makefun-black-friday-deal-finder-v3/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# The Friday Ledger — a real Black Friday deal finder

A static site of 60 real Black Friday deals, each price checked by hand on
Friday 28 November 2026, with an honest verdict on whether each one is
really a deal. Search, filter by category / store / discount, sort by
discount, dollars saved or price — and the same product compared across
stores where it is on sale at more than one.

## How it works

- `app/` — the site as static files, no build step, no network request.
  `index.html` opens in desktop Chrome and on a phone. `data.js` holds the
  60 checked deals (product, store, store link, sale price, usual price,
  check time, verdict). `main.js` renders, searches, filters and sorts.
  `style.css` is the paper-and-ink design.
- `main.ts` (Node 22) — copies `app/` and `screenshots/` to `/output` and
  writes `/output/dossier.json` with `buildDossier` from
  `vendor/makefun-frontend.ts` (the kit's copy, unchanged).
- `screenshots/` — real renders of the site running, desktop and phone.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Or serve `app/` with any static server and open `index.html`.

## How the prices were checked

Most prices were read on the store's own product page (or the store's own
search page, which shows its sale and reg prices) on 28 Nov 2026,
08:19–08:36 WIB — after the competition opened. Amazon blocks direct reads,
so the four Amazon prices were verified at 08:57 WIB against Black Friday
roundups dated 27 Nov that name Amazon and show the same prices live; each
Amazon deal names its source on its card. Walmart prices come the same way,
from roundups naming Walmart. Nothing is guessed: a deal whose price could
not be verified was left out. See `RESEARCH.md` for the per-deal source
list. Prices move fast on Black Friday — the site says so, and tells
shoppers to confirm at the store before buying.

## The verdict

- **Strong price** — 40%+ below the store's usual price.
- **Good cut** — 25–39% below usual.
- **Decent cut** — 15–24% below usual.
- **Small cut** — under 15%: a routine sale, not a bargain.
- **Back to launch price** — the sale price only matches what the product
  cost at launch (the Switch 2 bundle: $499.99 at launch, $549.99 after a
  September hike).

Built for the make.fun bounty
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).
