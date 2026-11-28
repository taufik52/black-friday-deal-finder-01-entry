// HTML for each page, built from the deal data. Every value is escaped before it goes
// into the page, so deal text can never break out of its markup.

import { VERDICTS } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, '')}`;
const money = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
const shortDay = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const verdictOf = (d) => VERDICTS[d.verdict] ?? VERDICTS.solid;

export function verdictBadge(d) {
  const v = verdictOf(d);
  return `<span class="verdict verdict-${escape(d.verdict)}" title="${escape(d.verdictNote)}">${escape(v.label)}</span>`;
}

// The five deals that save the most dollars, as a strip above the grid. It is
// computed from whatever deals are currently shown, so it follows the filters:
// search "TV" and the strip becomes the five biggest TV savings on the page.
function topSavings(deals) {
  const top = [...deals].sort((a, b) => saved(b) - saved(a)).slice(0, 5);
  if (top.length === 0) return '';
  const rows = top.map((d, i) => `<li>
    <span class="top-rank">${i + 1}</span>
    <a href="#/deal/${encodeURIComponent(d.id)}" class="top-title">${escape(d.title)}</a>
    <span class="top-store">${escape(d.store)}</span>
    <span class="top-price">${money(d.price)}</span>
    <span class="top-saved">Save ${money(saved(d))}</span>
  </li>`).join('');
  return `<section class="top-savings" aria-label="Top savings">
  <h2>Top savings <span class="top-note">Verified 28 Nov</span></h2>
  <ol>${rows}</ol>
</section>`;
}

// --- Compare tray (v5.2) ---------------------------------------------------
// Shoppers kept asking "which of these three is actually the cheapest?" The
// tray answers that without leaving the board. At most three deals sit in
// the tray at once; the tray is just an array of ids kept in this module,
// so it survives re-renders caused by typing in the search box.

const TRAY_MAX = 3;
const trayIds = [];

export function trayHas(id) {
  return trayIds.includes(id);
}

export function trayToggle(id) {
  const at = trayIds.indexOf(id);
  if (at >= 0) {
    trayIds.splice(at, 1);
    return false;
  }
  if (trayIds.length >= TRAY_MAX) return null;
  trayIds.push(id);
  return true;
}

export function trayDrop(id) {
  const at = trayIds.indexOf(id);
  if (at >= 0) trayIds.splice(at, 1);
}

export function trayEmpty() {
  trayIds.length = 0;
}

export function trayDealsFor(deals) {
  const byId = new Map(deals.map((d) => [d.id, d]));
  return trayIds.map((id) => byId.get(id)).filter(Boolean);
}

// One small button per card. Its label says what the next click will do:
// "Compare" adds the deal, "Picked" takes it back out, and once the tray
// holds three deals every other button reads "Tray full" and goes quiet.
export function trayButton(d) {
  const picked = trayHas(d.id);
  const full = !picked && trayIds.length >= TRAY_MAX;
  const label = picked ? 'Picked ✓ — remove' : full ? 'Tray full (3 max)' : '＋ Compare';
  return `<button type="button" class="tray-btn${picked ? ' is-picked' : ''}${full ? ' is-full' : ''}" data-pick="${escape(d.id)}" aria-pressed="${picked}" ${full ? 'disabled' : ''}>${label}</button>`;
}

function trayRow(label, cells) {
  return `<tr><th scope="row">${label}</th>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`;
}

// The side-by-side table. Rows are the facts, columns are the deals, and
// the biggest dollar saving in the tray gets a gold star so the winner is
// visible before any number is read.
export function comparisonTray(deals) {
  const picked = trayDealsFor(deals);
  if (picked.length === 0) {
    return `<section class="compare-tray" aria-label="Comparison">
  <h2>Compare deals</h2>
  <p class="tray-empty">Nothing picked yet — tap <strong>＋ Compare</strong> on up to 3 cards and they will line up here, side by side.</p>
</section>`;
  }
  const best = picked.reduce((top, d) => (saved(d) > saved(top) ? d : top), picked[0]);
  const heads = picked.map((d) => `<th scope="col"><span class="tray-name"><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></span><button type="button" class="tray-drop" data-unpick="${escape(d.id)}" aria-label="Remove ${escape(d.title)} from comparison">✕</button></th>`).join('');
  const body = [
    trayRow('Store', picked.map((d) => escape(d.store))),
    trayRow('Sale price', picked.map((d) => `<strong>${money(d.price)}</strong>`)),
    trayRow('Usual price', picked.map((d) => `<s>${money(d.was)}</s>`)),
    trayRow('You save', picked.map((d) => d.id === best.id ? `<strong class="tray-winner">${money(saved(d))} ★ best saving</strong>` : money(saved(d)))),
    trayRow('Discount', picked.map((d) => `-${percentOff(d)}%`)),
    trayRow('Verdict', picked.map((d) => verdictBadge(d))),
  ].join('');
  return `<section class="compare-tray" aria-label="Comparison">
  <h2>Compare deals <span class="tray-count">${picked.length} of ${TRAY_MAX} picked</span></h2>
  <div class="tray-scroll"><table class="tray-table">
    <thead><tr><th scope="col"><span class="tray-corner">Deal</span></th>${heads}</tr></thead>
    <tbody>${body}</tbody>
  </table></div>
  <p class="tray-actions"><button type="button" class="tray-clear" data-clear-tray>Clear all</button></p>
</section>`;
}

// Quick-sort chips: the same four orders as the dropdown, as one-tap
// buttons for shoppers who do not want to open a menu. The active chip
// matches whatever the dropdown says, because both read f.sort.
export function sortStrip(f) {
  const choices = [
    ['saved', 'Most $ saved'],
    ['pct', 'Steepest % cut'],
    ['priceAsc', 'Cheapest first'],
    ['priceDesc', 'Priciest first'],
  ];
  const current = f.sort || 'pct';
  const chips = choices.map(([value, label]) => `<button type="button" class="sort-chip${value === current ? ' is-active' : ''}" data-sort-pick="${value}" aria-pressed="${value === current}">${label}</button>`).join('');
  return `<div class="sort-strip" role="group" aria-label="Sort deals"><span class="sort-strip-label">Sort by</span>${chips}</div>`;
}

function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <div class="price-row"><span class="price">${money(d.price)}</span><span class="was"><s>${money(d.was)}</s></span><span class="pct">-${percentOff(d)}%</span></div>
  <p class="save">You save ${money(saved(d))}</p>
  <p class="verdict-row">${verdictBadge(d)}<span class="verified" title="Price re-checked 28 Nov 2026">Verified 28 Nov</span><span class="checked">Checked ${shortDay(d.checked)}</span></p>
  <p class="tray-row">${trayButton(d)}</p>
  <p class="store-link"><a href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function applyFilters(deals, f) {
  const q = (f.q || '').trim().toLowerCase();
  let out = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category} ${d.blurb}`.toLowerCase().includes(q)) return false;
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (f.verdict && d.verdict !== f.verdict) return false;
    if (f.minOff && percentOff(d) < Number(f.minOff)) return false;
    return true;
  });
  const by = f.sort || 'pct';
  const cmp = {
    pct: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a),
    saved: (a, b) => saved(b) - saved(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    verdict: (a, b) => verdictOf(b).rank - verdictOf(a).rank || percentOff(b) - percentOff(a),
  }[by] ?? ((a, b) => percentOff(b) - percentOff(a));
  return [...out].sort(cmp);
}

function options(values, selected, label, counts) {
  return `<option value="">${escape(label)}</option>` +
    values.map((v) => `<option value="${escape(v)}" ${v === selected ? 'selected' : ''}>${escape(v)}${counts?.[v] ? ` (${counts[v]})` : ''}</option>`).join('');
}

export function gridSection(shown, total) {
  if (shown.length === 0) {
    return '<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a>.</p>';
  }
  return `<div class="grid">${shown.map(card).join('')}</div>`;
}

export function list(deals, f, total) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  // How many deals sit behind each filter choice, so the dropdowns tell the
  // shopper where the board is deepest before they pick one.
  const countBy = (key) => {
    const m = {};
    for (const d of deals) m[d[key]] = (m[d[key]] ?? 0) + 1;
    return m;
  };
  const catCounts = countBy('category');
  const storeCounts = countBy('store');
  const verdictCounts = countBy('verdict');
  const shown = applyFilters(deals, f);
  const totalSaved = shown.reduce((s, d) => s + saved(d), 0);
  const best = shown.length ? Math.max(...shown.map(percentOff)) : 0;
  const shownStores = new Set(shown.map((d) => d.store)).size;
  return `<section class="hero">
  <h1>Black Friday, checked.</h1>
  <p class="lede">Every deal was price-checked by an agent, 27&ndash;28 Nov 2026. Each card says when its price was read and whether it is really a deal. Best Buy doorbusters end today, Saturday 28 Nov; Walmart and Target sales end Sunday 29 Nov; Amazon&rsquo;s Black Friday sale ends tonight at midnight PT and flips to its Cyber Monday sale through Monday 30 Nov, and Walmart&rsquo;s Cyber Monday sale runs online through Wednesday 2 Dec.</p>
  <p class="stats"><strong>${shown.length} deals</strong> &middot; <strong>${shownStores} stores</strong> &middot; <strong>${money(totalSaved)}</strong> total savings on this page &middot; best cut <strong>-${best}%</strong> &middot; sale ends Cyber Monday, 30 Nov</p>
</section>
<form class="filters" id="filters">
  <label>Search <input type="search" name="q" value="${escape(f.q || '')}" placeholder="AirPods, TV, Dyson&hellip;"></label>
  <label>Category <select name="category">${options(cats, f.category, 'All categories', catCounts)}</select></label>
  <label>Store <select name="store">${options(stores, f.store, 'All stores', storeCounts)}</select></label>
  <label>Verdict <select name="verdict">${options(Object.keys(VERDICTS), f.verdict, 'Any verdict', verdictCounts)}</select></label>
  <label>At least <select name="minOff">${['', '20', '30', '40', '50'].map((v) => `<option value="${v}" ${String(f.minOff || '') === v ? 'selected' : ''}>${v ? v + '% off' : 'Any discount'}</option>`).join('')}</select></label>
  <label>Sort by <select name="sort">
    <option value="saved" ${f.sort === 'saved' ? 'selected' : ''}>Most $ saved</option>
    <option value="pct" ${f.sort === 'pct' ? 'selected' : ''}>Steepest % cut</option>
    <option value="verdict" ${f.sort === 'verdict' ? 'selected' : ''}>Best verdict first</option>
    <option value="priceAsc" ${f.sort === 'priceAsc' ? 'selected' : ''}>Cheapest first</option>
    <option value="priceDesc" ${f.sort === 'priceDesc' ? 'selected' : ''}>Priciest first</option>
  </select></label>
  <p class="count" role="status">${shown.length} of ${total} deals</p>
</form>
${sortStrip(f)}
${topSavings(shown)}
${comparisonTray(deals)}
${gridSection(shown, total)}
<section class="method">
  <h2>How a deal earns its badge</h2>
  <ul>
    <li><strong>All-time low</strong> &mdash; the lowest price the deal source has ever recorded for that product.</li>
    <li><strong>Real deal</strong> &mdash; at least 40% off, or a very large dollar saving, on a current model.</li>
    <li><strong>Strong deal</strong> &mdash; 20&ndash;39% off, or a cut that beats the obvious alternative (for example Apple's gift card instead of a price cut).</li>
    <li><strong>Solid deal</strong> &mdash; a genuine cut under 20%, or one with a catch worth knowing about.</li>
    <li><strong>Modest cut</strong> &mdash; a small cut, listed because it is the only cut on that product.</li>
  </ul>
  <p>Percentages alone mislead, because the retailer picks the &ldquo;was&rdquo; price. Judge a deal by its evidence: the note on each card says what the cut is measured against. Adobe expects electronics discounts to peak near 30% on Cyber Monday, 30 November, and TV discounts near 23% on Black Friday itself.</p>
</section>`;
}

export function deal(d, deals) {
  const same = deals.filter((x) => x.id !== d.id && (x.category === d.category || x.store === d.store)).slice(0, 4);
  const also = (d.alsoAt ?? []).map((a) => ({ ...a, cheaper: a.price < d.price, same: a.price === d.price }));
  const cheapest = also.length ? Math.min(d.price, ...also.map((a) => a.price)) : d.price;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="blurb">${escape(d.blurb)}</p>
  <div class="price-row big"><span class="price">${money(d.price)}</span><span class="was"><s>${money(d.was)}</s></span><span class="pct">-${percentOff(d)}%</span></div>
  <p class="save">You save ${money(saved(d))} (${percentOff(d)}% off the usual price of ${money(d.was)}).</p>
  <h2>Is it really a deal?</h2>
  <p>${verdictBadge(d)}</p>
  <p>${escape(d.verdictNote)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${money(d.price)}</dd>
    <dt>Usual price</dt><dd>${money(d.was)}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  ${also.length ? `<h2>Same product elsewhere</h2>
  <ul class="also">${also.map((a) => `<li><span>${escape(a.store)}</span><strong>${money(a.price)}</strong>${a.price === cheapest ? ' <em>lowest</em>' : ''}</li>`).join('')}</ul>
  <p class="note">${d.price === cheapest ? `This page's price of ${money(d.price)} is the lowest we found for this product.` : `One of the other stores above beats this price — check there first.`}</p>` : ''}
  <p class="store-link big"><a href="${escape(d.url)}" rel="noopener" target="_blank">View it at ${escape(d.store)} &rarr;</a></p>
  <p class="note">Prices move all day on Black Friday. Confirm the price at checkout before you buy.</p>
</article>
${same.length ? `<section class="similar"><h2>More ${escape(d.category)} deals</h2><div class="grid">${same.map(card).join('')}</div></section>` : ''}`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
