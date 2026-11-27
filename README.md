# black-friday-deal-finder-01-entry

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/taufik52/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/taufik52/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealSleuth — a Black Friday deal finder with 26 real deals, each price-checked by an agent on Black Friday itself, 27 November 2026, live on the store's own page or in a deals source that names the store. Every deal carries its product, store, store link, sale price, usual price, discount and check time, plus a verdict (all-time low, real deal, strong, solid or modest cut) with the evidence behind it. Search and filter by category, store, verdict and discount; sort by biggest cut, biggest saving or price. Static files only: no build step, no network requests.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` through any static server with `app/` at its root. `main.ts` (Node 22) hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

## How the deals were checked

- 8 Best Buy deals were read live on bestbuy.com product pages on 27 Nov 2026, 07:26 UTC (MacBook Air M5 $999, TCL 65" TV $229.99, HP OmniBook 5 $449.99, Sony WH-1000XM5 $169.99, Galaxy S26 FE $499.99, Shark PowerDetect $199.99, Oura Ring 5 $399, Insignia 40" Fire TV $89.99).
- Amazon deals were read in 9to5Toys, 9to5Google, Yahoo Shopping, Product Bible, Redmond Pie and Benzinga coverage dated 19–27 Nov 2026 (AirPods Pro 3 $149 — Amazon's lowest price ever, per 9to5Toys — Apple Watch SE 3 $179, Kindle Paperwhite $129.99 and more).
- Walmart deals (Hisense 65" TV $228, Beats Studio Pro $99, Dyson V9 $270, Dyson V12 $429.99) and the Nintendo Switch 2 bundle ($499.99) come from the same dated deal coverage.
- Prices move all day on Black Friday: the site says when each price was read and where, and tells shoppers to confirm at checkout.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bvwh0bz2&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
