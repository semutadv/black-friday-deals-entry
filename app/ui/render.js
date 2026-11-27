// Rendering: deal cards for the grid and the single-deal detail view.
// Product visuals are inline SVG category tiles drawn here — no images load.

import { money, discountPct, savingAmount, checkedLabel } from "../lib/format.js";
import { verdictInfo } from "../lib/verdict.js";
import { siblingsOf } from "../lib/filter.js";
import { DEALS } from "../data/deals.js";

const ICONS = {
  "TVs": '<rect x="6" y="10" width="52" height="34" rx="4"/><path d="M24 56h16M32 44v12"/>',
  "Audio": '<path d="M14 38v-8a18 18 0 0 1 36 0v8"/><rect x="8" y="36" width="12" height="18" rx="5"/><rect x="44" y="36" width="12" height="18" rx="5"/>',
  "Laptops & Computing": '<rect x="12" y="14" width="40" height="28" rx="3"/><path d="M6 52h52l-4-8H10z"/>',
  "Gaming": '<rect x="8" y="22" width="48" height="24" rx="12"/><path d="M20 30v8M16 34h8"/><circle cx="42" cy="31" r="2.4"/><circle cx="47" cy="38" r="2.4"/>',
  "Kitchen": '<path d="M18 8h28l-3 10H21z"/><path d="M21 18v30a6 6 0 0 0 6 6h10a6 6 0 0 0 6-6V18"/><path d="M26 30h12"/>',
  "Toys": '<rect x="14" y="30" width="20" height="20" rx="3"/><rect x="30" y="14" width="20" height="20" rx="3"/>',
  "Tablets & E-Readers": '<rect x="16" y="8" width="32" height="48" rx="4"/><circle cx="32" cy="48" r="2.4"/>',
  "Phones & Wearables": '<rect x="20" y="6" width="24" height="52" rx="5"/><path d="M28 12h8"/>',
};

const TILE_HUES = {
  "TVs": "#274690",
  "Audio": "#7c2d62",
  "Laptops & Computing": "#14532d",
  "Gaming": "#7c2d12",
  "Kitchen": "#854d0e",
  "Toys": "#155e75",
  "Tablets & E-Readers": "#4c1d95",
  "Phones & Wearables": "#0f766e",
};

export function tileSvg(category) {
  const body = ICONS[category] || ICONS["TVs"];
  const hue = TILE_HUES[category] || "#334155";
  return `<svg viewBox="0 0 64 64" class="tile" style="--tile:${hue}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
}

export function verdictBadge(deal) {
  const v = verdictInfo(deal.verdict);
  return `<span class="badge ${v.cls}">${v.label}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card">
    <a class="card-main" href="#/deal/${deal.slug}">
      <div class="card-top">${tileSvg(deal.category)}<span class="pct">−${pct}%</span></div>
      <h3>${deal.name}</h3>
      <p class="blurb">${deal.blurb}</p>
      <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="save">Save ${money(savingAmount(deal))}</span></div>
      <div class="meta"><span class="store">${deal.store}</span>${verdictBadge(deal)}</div>
      <p class="evidence">${deal.evidence}</p>
      <p class="checked">Checked ${checkedLabel(deal.checkedAt)} · Source: ${deal.sourceName}</p>
    </a>
    <a class="store-link" href="${deal.storeUrl}" target="_blank" rel="noopener">View at ${deal.store} →</a>
  </article>`;
}

export function renderGrid(deals) {
  if (!deals.length) {
    return `<div class="empty"><h3>No deals match those filters</h3><p>Try a lower minimum discount or clear the search.</p></div>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function renderDetail(deal) {
  const pct = discountPct(deal);
  const v = verdictInfo(deal.verdict);
  const sibs = siblingsOf(DEALS, deal);
  let compare = "";
  if (sibs.length) {
    const rows = [deal, ...sibs]
      .sort((a, b) => a.sale - b.sale)
      .map(
        (d) => `<tr${d.slug === deal.slug ? ' class="here"' : ""}>
          <td>${d.store}${d.slug === deal.slug ? " (this one)" : ""}</td>
          <td>${money(d.sale)}</td><td>${money(d.usual)}</td><td>−${discountPct(d)}%</td>
          <td><a href="${d.storeUrl}" target="_blank" rel="noopener">View at ${d.store}</a></td></tr>`
      )
      .join("");
    compare = `<section class="compare"><h3>Same product, other stores</h3>
      <table><thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th></th></tr></thead><tbody>${rows}</tbody></table></section>`;
  }
  return `<article class="detail">
    <a class="back" href="#/">← All deals</a>
    <div class="detail-head">${tileSvg(deal.category)}
      <div><h2>${deal.name}</h2>
      <p class="blurb">${deal.blurb}</p>
      <div class="meta"><span class="store">${deal.store}</span><span class="cat">${deal.category}</span>${verdictBadge(deal)}</div></div>
    </div>
    <div class="detail-prices">
      <div><span class="lbl">Sale price</span><span class="sale big">${money(deal.sale)}</span></div>
      <div><span class="lbl">Usual price</span><span class="usual big">${money(deal.usual)}</span></div>
      <div><span class="lbl">You save</span><span class="save big">${money(savingAmount(deal))} (−${pct}%)</span></div>
    </div>
    <section class="verdict-box ${v.cls}"><h3>Verdict: ${deal.verdict}</h3>
      <p>${deal.evidence}.</p><p class="vnote">${v.note}.</p></section>
    ${compare}
    <p class="checked">Price checked ${checkedLabel(deal.checkedAt)} · Source: <a href="${deal.sourceUrl}" target="_blank" rel="noopener">${deal.sourceName}</a></p>
    <a class="store-link big-link" href="${deal.storeUrl}" target="_blank" rel="noopener">View this deal at ${deal.store} →</a>
  </article>`;
}
