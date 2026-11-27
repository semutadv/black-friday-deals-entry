// DealScope wiring: reads filter state from the URL hash, renders the grid
// or a deal detail, and keeps the controls and the hash in sync.
// Routes: #/  #/?q=&cat=&store=&min=&sort=  #/deal/<slug>

import { DEALS, CATEGORIES, STORES } from "../data/deals.js";
import { applyFilters, applySort, SORTS } from "../lib/filter.js";
import { latestChecked, checkedLabel } from "../lib/format.js";
import { renderGrid, renderDetail } from "./render.js";

const els = {
  summary: document.getElementById("summary"),
  chips: document.getElementById("chips"),
  search: document.getElementById("search"),
  store: document.getElementById("storeSel"),
  min: document.getElementById("minSel"),
  sort: document.getElementById("sortSel"),
  count: document.getElementById("resultCount"),
  listView: document.getElementById("listView"),
  detailView: document.getElementById("detailView"),
  controls: document.getElementById("controls"),
};

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  if (raw.startsWith("deal/")) return { view: "detail", slug: raw.slice(5) };
  const p = new URLSearchParams(raw.includes("?") ? raw.slice(raw.indexOf("?") + 1) : raw);
  return {
    view: "list",
    q: p.get("q") || "",
    cat: p.get("cat") || "",
    store: p.get("store") || "",
    min: Number(p.get("min") || 0),
    sort: p.get("sort") || "verdict",
  };
}

function hashFor(f) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.cat) p.set("cat", f.cat);
  if (f.store) p.set("store", f.store);
  if (f.min) p.set("min", String(f.min));
  if (f.sort && f.sort !== "verdict") p.set("sort", f.sort);
  const s = p.toString();
  return "#/" + (s ? "?" + s : "");
}

function buildControls() {
  els.summary.textContent =
    `${DEALS.length} deals checked across ${STORES.length} stores · last checked ${checkedLabel(latestChecked(DEALS))}`;
  els.chips.innerHTML =
    `<button class="chip" data-cat="">All</button>` +
    CATEGORIES.map((c) => `<button class="chip" data-cat="${c}">${c}</button>`).join("");
  els.store.innerHTML =
    `<option value="">All stores</option>` + STORES.map((s) => `<option>${s}</option>`).join("");
  els.sort.innerHTML = SORTS.map((s) => `<option value="${s.key}">${s.label}</option>`).join("");
}

function syncControls(f) {
  els.search.value = f.q;
  els.store.value = f.store;
  els.min.value = String(f.min || 0);
  els.sort.value = f.sort;
  els.chips.querySelectorAll(".chip").forEach((b) =>
    b.classList.toggle("on", (b.dataset.cat || "") === (f.cat || ""))
  );
}

function currentFilters() {
  return {
    q: els.search.value,
    cat: els.chips.querySelector(".chip.on")?.dataset.cat || "",
    store: els.store.value,
    min: Number(els.min.value || 0),
    sort: els.sort.value,
  };
}

function pushState() {
  const f = currentFilters();
  const h = hashFor(f);
  if (location.hash !== h) history.replaceState(null, "", h);
  drawList(f);
}

function drawList(f) {
  const deals = applySort(applyFilters(DEALS, f), f.sort);
  els.count.textContent = `${deals.length} of ${DEALS.length} deals`;
  els.listView.innerHTML = renderGrid(deals);
}

function draw() {
  const r = parseHash();
  if (r.view === "detail") {
    const deal = DEALS.find((d) => d.slug === r.slug);
    els.controls.hidden = true;
    els.listView.hidden = true;
    els.detailView.hidden = false;
    els.detailView.innerHTML = deal
      ? renderDetail(deal)
      : `<p class="empty">That deal is no longer listed. <a href="#/">Back to all deals</a></p>`;
    window.scrollTo(0, 0);
    return;
  }
  els.controls.hidden = false;
  els.listView.hidden = false;
  els.detailView.hidden = true;
  syncControls(r);
  drawList(r);
}

buildControls();
els.chips.addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  els.chips.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b));
  pushState();
});
els.search.addEventListener("input", pushState);
els.store.addEventListener("change", pushState);
els.min.addEventListener("change", pushState);
els.sort.addEventListener("change", pushState);
window.addEventListener("hashchange", draw);
draw();
