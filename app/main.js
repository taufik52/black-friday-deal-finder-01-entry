// DealSleuth: a Black Friday deal finder that runs entirely from static files.
// The deals live in data.js, so the site needs no network to show them; each deal
// links out to its store. Hash routes:
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with its verdict and evidence
//
// Filter state also lives in the hash query (#/?q=airpods&store=Amazon), so a
// filtered view is a link you can share, and the back button works.
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { CHECKED_NOTE, deals } from './data.js';
import { applyFilters, deal, gridSection, list, missing } from './views.js';

const app = document.getElementById('app');
const footerNote = document.getElementById('checked-note');

function readFilters() {
  const hash = location.hash.replace(/^#\/?/, '');
  const query = hash.split('?')[1] ?? '';
  const params = new URLSearchParams(query);
  return {
    q: params.get('q') ?? '',
    category: params.get('category') ?? '',
    store: params.get('store') ?? '',
    verdict: params.get('verdict') ?? '',
    minOff: params.get('minOff') ?? '',
    sort: params.get('sort') ?? 'pct',
  };
}

function writeFilters(f) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v) params.set(k, v);
  const q = params.toString();
  history.replaceState(null, '', `#/${q ? `?${q}` : ''}`);
}

function statsHtml(shown) {
  const totalSaved = shown.reduce((s, d) => s + (d.was - d.price), 0);
  const best = shown.length ? Math.max(...shown.map((d) => Math.round((1 - d.price / d.was) * 100))) : 0;
  const stores = new Set(shown.map((d) => d.store)).size;
  const money = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return `<strong>${shown.length} deals</strong> &middot; <strong>${stores} stores</strong> &middot; <strong>${money(totalSaved)}</strong> total savings on this page &middot; best cut <strong>-${best}%</strong> &middot; sale ends Cyber Monday, 30 Nov`;
}

function refreshResults(f) {
  const shown = applyFilters(deals, f);
  const grid = app.querySelector('.grid');
  const empty = app.querySelector('.empty');
  const count = app.querySelector('.count');
  const stats = app.querySelector('.stats');
  if (count) count.textContent = `${shown.length} of ${deals.length} deals`;
  if (stats) stats.innerHTML = statsHtml(shown);
  const html = gridSection(shown, deals.length);
  if (grid) grid.outerHTML = html;
  else if (empty) empty.outerHTML = html;
}

function bindFilters(f) {
  const form = document.getElementById('filters');
  if (!form) return;
  form.addEventListener('input', (event) => {
    const el = event.target;
    if (!el.name) return;
    f[el.name] = el.value;
    writeFilters(f);
    refreshResults(f);
  });
  form.addEventListener('submit', (event) => event.preventDefault());
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealSleuth`;
    app.innerHTML = found ? deal(found, deals) : missing();
  } else {
    const f = readFilters();
    document.title = 'DealSleuth — Black Friday deals, checked';
    app.innerHTML = list(deals, f, deals.length);
    bindFilters(f);
  }
  if (footerNote) footerNote.textContent = CHECKED_NOTE;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
