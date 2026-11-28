// The Friday Ledger — rendering, search, filters and sorting.
// One job: turn the checked deals in data.js into the page a shopper reads.

import { DEALS, CATEGORIES, STORES, CHECKED_DAY } from './data.js';

/** Percent off, rounded to a whole number. */
export function pctOf(deal) {
  return Math.round((1 - deal.price / deal.usual) * 100);
}

/** Dollars saved. */
export function savedOf(deal) {
  return deal.usual - deal.price;
}

function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Escape text for insertion into HTML. */
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * The honest verdict for a deal: a tier from its discount, or the launch-price
 * call-out when the "sale" only returns the product to its launch price.
 */
export function verdictOf(deal) {
  if (deal.signal === 'launch') {
    return { cls: 'launch', label: 'Back to launch price', text: deal.note };
  }
  const pct = pctOf(deal);
  if (pct >= 40) return { cls: 'strong', label: 'Strong price', text: `${pct}% below the store's usual price — the deepest kind of cut on this page.` };
  if (pct >= 25) return { cls: 'good', label: 'Good cut', text: `${pct}% below usual — a real saving on a name product.` };
  if (pct >= 15) return { cls: 'decent', label: 'Decent cut', text: `${pct}% below usual — worth it if you already wanted one.` };
  return { cls: 'small', label: 'Small cut', text: `Only ${pct}% below usual — a routine sale, not a bargain.` };
}

/** One deal card, as HTML. */
function cardHtml(deal) {
  const pct = pctOf(deal);
  const v = verdictOf(deal);
  const note = deal.note && deal.signal !== 'launch'
    ? `<span class="v-note">${esc(deal.note)}</span>` : '';
  const also = deal.also ? `<p class="also">${esc(deal.also)}</p>` : '';
  return `<article class="card">
    <div class="card-top"><span class="card-cat">${esc(deal.cat)}</span><span class="card-store">${esc(deal.store)}</span></div>
    <span class="badge">−${pct}%</span>
    <h3>${esc(deal.name)}</h3>
    <p class="price-row"><span class="price-now">${money(deal.price)}</span><span class="price-was">${money(deal.usual)}</span><span class="price-saved">save ${money(savedOf(deal))}</span></p>
    <p class="verdict ${v.cls}"><span class="v-label">${esc(v.label)}</span> ${esc(v.text)}${note}</p>
    ${also}
    <div class="card-foot">
      <p class="checked">Price checked ${esc(CHECKED_DAY)}, ${esc(deal.checked)} at ${esc(deal.store)}</p>
      <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
    </div>
  </article>`;
}

/** The current filter state, read from the controls. */
function readState() {
  return {
    q: document.getElementById('search').value.trim().toLowerCase(),
    cat: document.querySelector('.chip[aria-pressed="true"]')?.dataset.cat ?? 'All',
    store: document.getElementById('store-filter').value,
    minPct: Number(document.getElementById('discount-filter').value),
    sort: document.getElementById('sort').value,
  };
}

/** The deals that pass the current filters, in the current sort order. */
function visibleDeals(state) {
  let list = DEALS.filter((d) => {
    if (state.cat !== 'All' && d.cat !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (pctOf(d) < state.minPct) return false;
    if (state.q && !(d.name + ' ' + d.store + ' ' + d.cat).toLowerCase().includes(state.q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => pctOf(b) - pctOf(a) || savedOf(b) - savedOf(a),
    saved: (a, b) => savedOf(b) - savedOf(a),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return list.sort(by[state.sort]);
}

function render() {
  const state = readState();
  renderTopPicks(state);
  const list = visibleDeals(state);
  const grid = document.getElementById('deal-grid');
  grid.innerHTML = list.map(cardHtml).join('');
  document.getElementById('empty').hidden = list.length > 0;
  const total = DEALS.length;
  document.getElementById('result-count').innerHTML =
    list.length === total
      ? `Showing <strong>all ${total} deals</strong> — sorted by ${state.sort === 'discount' ? 'biggest discount' : state.sort}.`
      : `Showing <strong>${list.length} of ${total} deals</strong>.`;
}

/** The five deepest cuts, for the "Best of the day" strip. When a category
    filter is on, the strip follows it, so the top of the page always shows
    the best of what the shopper is looking at. */
function renderTopPicks(state) {
  const pool = state.cat === 'All' ? DEALS : DEALS.filter((d) => d.cat === state.cat);
  const top = [...pool].sort((a, b) => pctOf(b) - pctOf(a)).slice(0, 5);
  const heading = document.getElementById('picks-heading');
  if (state.cat === 'All') {
    heading.innerHTML = 'Best of the day <span class="picks-sub">— the five deepest cuts, by discount</span>';
  } else {
    heading.innerHTML = `Top picks in ${esc(state.cat)} <span class="picks-sub">— the five deepest cuts in this category</span>`;
  }
  document.getElementById('top-picks').innerHTML = top.map((d, i) => `
    <li><span class="pick-rank">#${i + 1} · ${esc(d.store)}</span>
    <span class="pick-name">${esc(d.name)}</span>
    <span class="pick-price"><strong>${money(d.price)}</strong><s>${money(d.usual)}</s><span class="pick-off">−${pctOf(d)}%</span></span></li>
  `).join('');
}

/** Build the category chips and the store menu from the data. */
function buildControls() {
  const chips = document.getElementById('category-chips');
  chips.innerHTML = CATEGORIES.map((c) => {
    const n = c === 'All' ? DEALS.length : DEALS.filter((d) => d.cat === c).length;
    return `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${c === 'All'}">${esc(c)} (${n})</button>`;
  }).join('');
  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    render();
  });

  const storeSel = document.getElementById('store-filter');
  storeSel.innerHTML = STORES.map((s) => {
    const n = s === 'All' ? DEALS.length : DEALS.filter((d) => d.store === s).length;
    return `<option value="${esc(s)}">${esc(s)} (${n})</option>`;
  }).join('');
}

/** The masthead totals: deal count, store count, dollars saved in all. */
function renderStats() {
  const totalSaved = DEALS.reduce((sum, d) => sum + savedOf(d), 0);
  document.getElementById('stat-deals').textContent = `${DEALS.length} deals`;
  document.getElementById('stat-stores').textContent = `${new Set(DEALS.map((d) => d.store)).size} stores`;
  document.getElementById('stat-saved').textContent = `${money(totalSaved)} saved in all`;
}

/** Read a shareable filter from the URL (?q=…&cat=…&store=…&min=…&sort=…),
    so a filtered view can be linked to. Unknown values are ignored. */
function applyUrlParams() {
  const p = new URLSearchParams(location.search);
  const q = p.get('q');
  if (q) document.getElementById('search').value = q;
  const cat = p.get('cat');
  if (cat && CATEGORIES.includes(cat)) {
    document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.cat === cat)));
  }
  const store = p.get('store');
  if (store && STORES.includes(store)) document.getElementById('store-filter').value = store;
  const min = p.get('min');
  if (min && ['0', '10', '20', '30', '40', '50'].includes(min)) document.getElementById('discount-filter').value = min;
  const sort = p.get('sort');
  if (sort && ['discount', 'saved', 'price-asc', 'price-desc', 'name'].includes(sort)) document.getElementById('sort').value = sort;
}

document.getElementById('search').addEventListener('input', render);
document.getElementById('store-filter').addEventListener('change', render);
document.getElementById('discount-filter').addEventListener('change', render);
document.getElementById('sort').addEventListener('change', render);

buildControls();
applyUrlParams();
renderStats();
render();
