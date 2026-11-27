// Rendering for the deal finder: the board, the deal pages and the About
// page. Views take plain data and return HTML strings; main.js owns the
// routing and the event wiring.

import { deals, VERDICTS, CATEGORIES, STORES, CHECKED_DAY } from "./data.js";
import { discountPct, saving, fmtPrice, fmtChecked, boardStats } from "./filters.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${esc(d.verdict)}" title="${esc(v.hint)}">${esc(v.label)}</span>`;
}

function dealCard(d) {
  const pct = discountPct(d);
  return `<article class="card">
    <div class="card-top"><span class="store">${esc(d.store)}</span>${verdictBadge(d)}</div>
    <h3><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h3>
    <p class="cat">${esc(d.category)}</p>
    <p class="prices"><span class="price">${fmtPrice(d.price)}</span>
      <span class="was">${fmtPrice(d.was)}</span>
      <span class="off">−${pct}%</span></p>
    <p class="save">You save ${fmtPrice(saving(d))}</p>
    <p class="checked">Checked ${fmtChecked(d.checked)} · ends ${esc(d.ends)}</p>
    <p class="actions"><a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
    <a class="btn ghost" href="#/deal/${esc(d.id)}">Why it's a deal</a></p>
  </article>`;
}

export function boardView(state, list) {
  const stats = boardStats(deals);
  const chips = ["All", ...CATEGORIES]
    .map((c) => `<button class="chip${state.category === c ? " on" : ""}" data-cat="${esc(c)}" aria-pressed="${state.category === c}">${esc(c)}</button>`)
    .join("");
  const storeOpts = ["All", ...STORES]
    .map((s) => `<option value="${esc(s)}"${state.store === s ? " selected" : ""}>${esc(s)}</option>`)
    .join("");
  const discOpts = [0, 20, 30, 40, 50]
    .map((n) => `<option value="${n}"${Number(state.minDiscount) === n ? " selected" : ""}>${n === 0 ? "Any discount" : "−" + n + "% or more"}</option>`)
    .join("");
  const sortOpts = [
    ["best", "Best deals first"],
    ["discount", "Biggest % off"],
    ["saving", "Biggest $ saving"],
    ["priceLow", "Lowest price"],
    ["priceHigh", "Highest price"],
  ]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`)
    .join("");
  const cards = list.length
    ? list.map(dealCard).join("")
    : `<p class="empty">No deals match that search. Try clearing a filter — every deal here was checked by hand, so the list is short on purpose.</p>`;
  return `
  <section class="hero">
    <p class="kicker">Black Friday · 27 Nov 2026 · Cyber Monday 30 Nov</p>
    <h1>Real Black Friday deals, checked today.</h1>
    <p class="lede">No inflated “was” prices, no made-up bargains. Every deal below was
    found and checked by hand against the store or a deals source that names it —
    with the date it was checked and the evidence for why it is (or isn't) a deal.</p>
    <ul class="stats">
      <li><strong>${stats.count}</strong> deals checked</li>
      <li><strong>${stats.newLows}</strong> new all-time lows</li>
      <li><strong>${fmtPrice(stats.totalSaving)}</strong> total savings</li>
      <li><strong>−${discountPct(stats.best)}%</strong> deepest cut</li>
    </ul>
  </section>
  <section class="controls" aria-label="Search and filter deals">
    <label class="search">Search
      <input id="q" type="search" placeholder="Try “airpods”, “TV”, “lego”…" value="${esc(state.q)}" autocomplete="off">
    </label>
    <label>Store <select id="store">${storeOpts}</select></label>
    <label>Discount <select id="mindisc">${discOpts}</select></label>
    <label>Sort <select id="sort">${sortOpts}</select></label>
  </section>
  <div class="chips" role="group" aria-label="Category">${chips}</div>
  <p class="count">${list.length} of ${deals.length} deals · sorted: ${esc(state.sortLabel)}</p>
  <section class="grid">${cards}</section>
  <p class="fine">Prices move fast on Black Friday — always confirm the price at
  checkout before you pay. “Was” is the store's list price, or the list price the
  store's own sale release states. Checked ${fmtChecked(CHECKED_DAY + "T00:00:00Z")}.</p>`;
}

export function dealView(d) {
  const pct = discountPct(d);
  const v = VERDICTS[d.verdict];
  const same = deals.filter((x) => x.id !== d.id && x.title === d.title);
  const compare = same.length
    ? `<section class="compare"><h2>Same product, another store</h2>
      ${same.map((x) => `<p><strong>${esc(x.store)}: ${fmtPrice(x.price)}</strong> (was ${fmtPrice(x.was)}) —
      <a href="#/deal/${esc(x.id)}">see that deal</a> · <a href="${esc(x.url)}" target="_blank" rel="noopener">view at ${esc(x.store)} ↗</a></p>`).join("")}
      <p class="tip">Cheapest first: ${[...same, d].sort((a, b) => a.price - b.price).map((x) => `${esc(x.store)} ${fmtPrice(x.price)}`).join(" · ")}.</p></section>`
    : "";
  const also = (d.alsoAt || [])
    .map((a) => `<p><strong>${esc(a.store)}: ${fmtPrice(a.price)}</strong> — also listed there, higher than here.</p>`)
    .join("");
  return `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail">
    <div class="card-top"><span class="store">${esc(d.store)}</span>${verdictBadge(d)}</div>
    <h1>${esc(d.title)}</h1>
    <p class="cat">${esc(d.category)} · ${esc(d.store)}</p>
    <p class="prices big"><span class="price">${fmtPrice(d.price)}</span>
      <span class="was">${fmtPrice(d.was)}</span>
      <span class="off">−${pct}% · save ${fmtPrice(saving(d))}</span></p>
    <p class="actions"><a class="btn big" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a></p>
    <section class="why"><h2>Why it's a deal — ${esc(v.label)}</h2>
      <p>${esc(d.evidence)}</p>
      <p class="hint">${esc(v.hint)}.</p></section>
    ${compare}${also ? `<section class="compare"><h2>Also at</h2>${also}</section>` : ""}
    <section class="proof"><h2>Checked, not guessed</h2>
      <dl>
        <dt>Price checked</dt><dd>${fmtChecked(d.checked)}</dd>
        <dt>Where it was read</dt><dd>${esc(d.source)}</dd>
        <dt>Sale ends</dt><dd>${esc(d.ends)}</dd>
        <dt>Store link</dt><dd><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.url)}</a></dd>
      </dl>
      <p class="fine">If the store's price has moved since we checked, the store's
      page is the truth — check it before you pay.</p></section>
  </article>`;
}

export function aboutView() {
  const stats = boardStats(deals);
  return `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail about">
    <h1>How this board checks a deal</h1>
    <p class="lede">A deal gets on this board only if a store or a deals source that
    names the store showed the price when we checked it. ${stats.count} deals made
    the cut; dozens did not.</p>
    <h2>What counts as a deal</h2>
    <ul>
      <li><strong>New low</strong> — the lowest price ever tracked for that product.</li>
      <li><strong>Strong deal</strong> — a real cut on a current model, worth buying.</li>
      <li><strong>Modest cut</strong> — a small saving; buy it only if you need it now.</li>
      <li><strong>Check the model</strong> — a deep cut where the model number matters:
      doorbuster TVs are sometimes limited-run models with no price history.</li>
    </ul>
    <h2>What we left out</h2>
    <ul>
      <li>Deals with no verifiable “was” price (Costco lists sale prices without one).</li>
      <li>Prices that had already expired before Black Friday (for example a Target
      headphone price that ran only through 22 Nov).</li>
      <li>Gift-card plays (a $100 gift card for $60 is store credit, not a price cut).</li>
      <li>Anything we could not tie to a store page or a named deals source.</li>
    </ul>
    <h2>Sources</h2>
    <p>Best Buy's 17 Nov Black Friday release (sale 19–28 Nov), Nintendo's Black
    Friday page, 9to5Toys' Amazon Black Friday coverage, The Verge's deal
    trackers, MacRumors, the Black Friday Deals Diary (updated 27 Nov), and
    store ad scans. Each deal page names its exact source and check date.</p>
    <p class="fine">Prices were checked 22–27 Nov 2026 and move fast on Black Friday.
    This board is a snapshot, not a live price feed — confirm every price at
    checkout. No prices here are affiliate links in disguise: the store links go
    straight to the store's search for the product.</p>
  </article>`;
}
