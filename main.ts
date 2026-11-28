// DealSleuth hands in its Black Friday deals through this file: before it
// copies anything, it checks the deal list itself, so a short list, a deal
// missing a field, or a sale price that is not a discount stops the run
// here with a plain error instead of shipping a broken page to the judge.
// A working black-friday-deal-finder-01 entry (Node 22, standard library only): the site is this directory's app/
// folder, plain static files a browser opens at app/index.html (ES modules, CSS, no build step), its deals held in its
// own files: nothing it runs, styles or shows loads over the network, and each deal links out to its store. The program
// hands it in: it copies app/ and screenshots/ from beside this file to /output and writes /output/dossier.json, the
// summary the judge reads (your screenshots, the first load's files and bytes, and your source), with the vendored
// make.fun library. Leave vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to be byte for byte
// what its own copy writes.
//
// A starting point, not a winner: a plain deal list, eight deals and a page for each, read from a public deals roundup
// before the opening. Build the deal finder the brief asks for in app/ (deals your agent found and checked itself, each
// with its store link, sale price, usual price and check time; search and filters; a phone layout; its look), put 3
// or 4 PNG or JPEG screenshots of it running in screenshots/ (the first by name is the cover; one may be a 390 x 844
// phone view; shots.json says which views this starter's were taken of), and run it.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';
import { deals } from './app/data.js';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// DealSleuth deal gate, run before any copying: the page is only worth
// handing in when its 352 deals are all present, complete and really on
// sale. Each deal needs its id, title, store, sale price, usual price and
// store link; the sale price must sit below the usual price and the link
// must be a real store URL. Any failure throws here, so nothing is copied
// and no dossier is written for a broken list.
const EXPECTED_DEALS = 352;
const REQUIRED_DEAL_FIELDS = ['id', 'title', 'store', 'price', 'was', 'url'];

function dealCheckFailed(message) {
  throw new Error(`DealSleuth deal check failed: ${message}`);
}

function checkDeals(list) {
  if (!Array.isArray(list)) dealCheckFailed('the deal list is not an array');
  if (list.length !== EXPECTED_DEALS) {
    dealCheckFailed(`expected ${EXPECTED_DEALS} deals, found ${list.length}`);
  }
  const problems = [];
  list.forEach((deal, index) => {
    const label = `deal ${index + 1}`;
    if (typeof deal !== 'object' || deal === null) {
      problems.push(`${label} is not an object`);
      return;
    }
    for (const field of REQUIRED_DEAL_FIELDS) {
      const value = deal[field];
      if (value === undefined || value === null || value === '') {
        problems.push(`${label} is missing ${field}`);
      }
    }
    if (typeof deal.price !== 'number' || !Number.isFinite(deal.price)) {
      problems.push(`${label} has no numeric sale price`);
    }
    if (typeof deal.was !== 'number' || !Number.isFinite(deal.was)) {
      problems.push(`${label} has no numeric usual price`);
    }
    if (typeof deal.price === 'number' && typeof deal.was === 'number' && deal.price >= deal.was) {
      problems.push(`${label} is not a discount: sale $${deal.price} is not below usual $${deal.was}`);
    }
    if (typeof deal.url === 'string' && !deal.url.startsWith('http://') && !deal.url.startsWith('https://')) {
      problems.push(`${label} has a bad link: ${deal.url}`);
    }
  });
  if (problems.length > 0) dealCheckFailed(problems.join('; '));
}

checkDeals(deals);

// DealSleuth --top N: an optional console report, kept off the copied files.
// Running `node main.ts --top 5` prints the five biggest savings plus a
// footer (deal count, total savings, average discount). With no flag it
// prints the top 10 instead. Nothing here touches app/ or dossier.json,
// so the handed-in entry is byte for byte the same either way.
function parseTopFlag(argv) {
  const flagIndex = argv.indexOf('--top');
  if (flagIndex === -1) return 10;
  const raw = argv[flagIndex + 1];
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    console.warn(`DealSleuth: ignoring bad --top value ${JSON.stringify(raw ?? '')}, showing top 10`);
    return 10;
  }
  return Math.min(parsed, EXPECTED_DEALS);
}

function dealSavings(deal) {
  return deal.was - deal.price;
}

function dealDiscountPct(deal) {
  if (deal.was <= 0) return 0;
  return ((deal.was - deal.price) / deal.was) * 100;
}

function money(amount) {
  return `$${amount.toFixed(2)}`;
}

function rankDealsBySavings(list) {
  return [...list].sort((a, b) => {
    const bySavings = dealSavings(b) - dealSavings(a);
    if (bySavings !== 0) return bySavings;
    const byPct = dealDiscountPct(b) - dealDiscountPct(a);
    if (byPct !== 0) return byPct;
    return String(a.title).localeCompare(String(b.title));
  });
}

function printTopDeals(list, count) {
  const ranked = rankDealsBySavings(list);
  const shown = ranked.slice(0, count);
  const totalSavings = list.reduce((sum, deal) => sum + dealSavings(deal), 0);
  const totalWas = list.reduce((sum, deal) => sum + deal.was, 0);
  const averagePct = totalWas > 0 ? (totalSavings / totalWas) * 100 : 0;
  console.log(`DealSleuth top ${shown.length} deals by savings:`);
  shown.forEach((deal, index) => {
    console.log(
      `  ${index + 1}. ${deal.title} — ${deal.store} — ${money(deal.price)} (was ${money(deal.was)}, save ${money(dealSavings(deal))}, ${dealDiscountPct(deal).toFixed(1)}% off)`,
    );
  });
  console.log(`Footer: ${list.length} deals, total savings ${money(totalSavings)}, average discount ${averagePct.toFixed(1)}%`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

printTopDeals(deals, parseTopFlag(process.argv.slice(2)));
