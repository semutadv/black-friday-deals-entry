// Filtering and sorting for the deal list. Pure functions over the data.

import { discountPct, savingAmount } from "./format.js";
import { verdictScore } from "./verdict.js";

export const SORTS = [
  { key: "verdict", label: "Best verdict" },
  { key: "pct", label: "Biggest saving %" },
  { key: "amount", label: "Biggest saving $" },
  { key: "price", label: "Lowest price" },
];

export function applyFilters(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (f.cat && d.category !== f.cat) return false;
    if (f.store && d.store !== f.store) return false;
    if (f.min && discountPct(d) < f.min) return false;
    if (q) {
      const hay = `${d.name} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function applySort(deals, sortKey) {
  const list = [...deals];
  switch (sortKey) {
    case "pct":
      list.sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale);
      break;
    case "amount":
      list.sort((a, b) => savingAmount(b) - savingAmount(a));
      break;
    case "price":
      list.sort((a, b) => a.sale - b.sale);
      break;
    case "verdict":
    default:
      list.sort(
        (a, b) =>
          verdictScore(b.verdict) - verdictScore(a.verdict) ||
          discountPct(b) - discountPct(a) ||
          a.sale - b.sale
      );
  }
  return list;
}

// Deals for the same product at other stores (cross-store comparison).
export function siblingsOf(deals, deal) {
  if (!deal.group) return [];
  return deals.filter((d) => d.group === deal.group && d.slug !== deal.slug);
}
