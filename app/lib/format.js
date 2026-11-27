// Formatting helpers: money, percents and check timestamps.

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  return Number.isInteger(n) ? "$" + n.toLocaleString("en-US") : money(n);
}

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

// "2026-11-27T19:32:00Z" -> "Nov 27, 19:32 UTC"
export function checkedLabel(iso) {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${hh}:${mm} UTC`;
}

export function latestChecked(deals) {
  return deals.reduce((max, d) => (d.checkedAt > max ? d.checkedAt : max), deals[0].checkedAt);
}
