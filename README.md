# black-friday-deal-finder-01-entry

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/taufik52/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/taufik52/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealSleuth — a Black Friday deal finder with 114 real deals across 10 stores and 21 categories, each price-checked by an agent across Black Friday weekend, 27–28 November 2026, live on the store's own page or in a deals source that names the store. Total savings on the board: $29,979.76. Every deal carries its product, store, store link, sale price, usual price, discount and check time, plus a verdict (all-time low, real deal, strong, solid or modest cut) with the evidence behind it. Search and filter by category, store, verdict and discount; sort by biggest cut, biggest saving or price; detail pages compare the same product's price across stores. Static files only: no build step, no network requests.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` through any static server with `app/` at its root. `main.ts` (Node 22) hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

## How the deals were checked

- 8 Best Buy deals were read live on bestbuy.com product pages on 27 Nov 2026, 07:26 UTC (TCL 65" TV $229.99, HP OmniBook 5 $449.99, Sony WH-1000XM5 $169.99, Galaxy S26 FE $499.99, Shark PowerDetect $199.99, Oura Ring 5 $399, Insignia 40" Fire TV $89.99), and the MacBook Air M5 was re-checked at $1,049 in Benzinga's Black Friday coverage the same day.
- Amazon deals were read in 9to5Toys, 9to5Google, 9to5Mac, MacRumors, Yahoo Shopping, Product Bible, Redmond Pie, Benzinga, TechSpot and The Sun Report coverage dated 19–27 Nov 2026 (AirPods Pro 3 $149 — Amazon's lowest price ever, per 9to5Toys — Apple Watch SE 3 $179, Kindle Paperwhite $129.99, MacBook Pro 14 M6 $1,749, Roku 65" OLED $799.99 and more).
- Walmart deals (Hisense 65" TV $228, Beats Studio Pro $99, Dyson V9 $270, Dyson V12 $429.99, TCL 55" Roku TV $168, VIZIO 75" QLED $348, onn 43" TV $89) and the Nintendo Switch 2 bundle ($499.99) come from the same dated deal coverage.
- New for round 3 (28 Nov 2026, 05:15 WIB): 38 more deals from The Shortcut, 9to5Toys, CNN Underscored, ScreenRant, DealNews and PC Guide coverage dated 26–28 Nov 2026 — Best Buy doorbusters (Hisense 98" QD5 $799.99, LG 65" C6 OLED $1,399.99, iPhone Air $799), Amazon's Galaxy S26 Ultra $949.99, Echo Time $99.99 and Echo Studio $159.99, Walmart's Meta Quest 3S $297 and PS5 DualSense $54, Target's iPad A16 from $379.99, a LEGO shelf (Star Wars, Botanicals, Speed Champions, Creator) and a PC shelf (Acer Predator X32 X $649.99, Samsung 49" Odyssey $854.98, HP OMEN 16 OLED $2,399, CyberPowerPC RTX 5060 Ti $1,299.99, Lexar 4TB SSD $719.99). Two new categories: Toys and Accessories. Two prices moved since v2 and were corrected: MacBook Air M5 13" is now $999 at Amazon (was $1,049), and the Fire TV Stick 4K is $19.99 (was listed $19). Eleven headline prices were re-confirmed in the same evening coverage (AirPods Pro 3 $149, Sony WH-1000XM5 $169.99, Switch 2 bundle $499, Beats Studio Pro $99, onn 43" TV $89, MacBook Pro 14 M6 $1,749, Apple Watch SE 3 $179, AirPods Max 2 $419, Samsung 9100 Pro 2TB $349.99, Apple Watch Series 12 $299, MacBook Neo $599.99).
- Prices move all day on Black Friday: the site says when each price was read and where, and tells shoppers to confirm at checkout. Best Buy doorbusters end Saturday 28 Nov; Walmart and Target sales end Sunday 29 Nov; Amazon runs to Cyber Monday 30 Nov; Walmart's Cyber Monday sale runs online through Wednesday 2 Dec.
- New for the 19:42 WIB round (28 Nov 2026, 08:45 WIB): 31 more deals from gagadget's 40 biggest deals (published 27 Nov, prices re-checked 27 Nov), MacRumors' 50+ Apple deals (26 Nov, updated 28 Nov), PC Guide's live blog (27 Nov evening) and HowToGeek (28 Nov) — a robot-vacuum shelf (Shark PowerDetect NeverTouch $350, roborock Q10 S5+ $230, eufy C28 $380, Roomba 105 $139), smart-home shelf (Blink Mini 2K+ $16, Echo Pop Kids $20, Echo Spot $45, Ring Indoor Cam 2K $25, Fire TV Stick 4K Plus $30), a power-station shelf (BLUETTI Elite 100 Mini $380), TVs (TCL 65" QM8L $998, Hisense 65" U7SG $798, Sony 77" BRAVIA 6 $1,798), audio (LG S95TR $680, Samsung HW-B400F $70), Apple configs (Beats 360 $249, Watch Series 12 46mm $349, Watch SE 3 44mm $209, M6 MacBook Pro 24GB $1,949 and 32GB $2,149, 16" PROLED $3,099, 15" MacBook Air M5 $1,199, iPad Air M4 $649, Studio Display $1,399, Watch Ultra 3 $549 at Best Buy) and Galaxy Watch 8 40mm $199.99. Two new categories: Robot vacuums and Power (21 categories total). One price corrected: MacBook Neo 512GB is $699.99, not $699. No old deal was removed — none was proven sold out or expired in the 28 Nov morning coverage; headline prices (AirPods Pro 3 $149, MacBook Air M5 $999, MacBook Pro 14 M6 $1,749, Switch 2 bundle $499, Samsung 9100 Pro $349.99, Hisense 85" U6 Pro $947.99) were re-confirmed in the same coverage.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bvwh0bz2&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
