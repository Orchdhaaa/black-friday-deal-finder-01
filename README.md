# Beacon — Real Black Friday Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Orchdhaaa/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Orchdhaaa/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Beacon is a Black Friday deal finder with 29 real deals checked by hand on 27 Nov 2026 — sale price, usual price, discount and the evidence for each. AirPods Pro 3 at $149 (a new low), the M5 MacBook Air at $989, the Sony WH-1000XM5 at $169: every deal names the store, the price, when it was checked and where it was read, plus an honest verdict (new low, strong deal, modest cut, or check-the-model). Search, filters by category, store and discount, five sorts, a page per deal with cross-store price comparison, and a phone layout. Nothing is invented: a price no store or deals source showed was left out, and the About page says what was excluded and why.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network requests, no tracking: the site is static files in `app/`, and the deals are data in `app/data.js`.

## What is inside

- **Board** — 29 deals across 10 categories and 4 stores, each with sale price, usual price, discount, saving, verdict badge, check date and store link.
- **Search and filters** — full-text search, category chips (shareable `#/category/...` routes), store and minimum-discount filters, five sorts including biggest saving.
- **Deal pages** — the evidence for the verdict, the exact source and check date, the sale end date, and the same product compared across stores where it is listed twice (MacBook Air: $989 at Amazon vs $1,049 at Best Buy).
- **How we check** — the methodology page: what counts as a deal, what was left out (no verifiable “was” price, expired prices, gift-card plays), and the sources.

## Verify it

```sh
node main.ts            # writes out/ (or /output) with app/, screenshots/, dossier.json
```

Screenshots in `screenshots/` are real renders of the site's own code (desktop 1280x800 and phone 390x844), taken with headless Chromium; the playtest script lives in the workspace's `tools/` folder, not in the entry.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1kansq7j&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

---
