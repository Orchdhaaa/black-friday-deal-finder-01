// Routing and event wiring for the deal finder. Reads the hash route,
// renders the matching view, and keeps the board's controls live.

import { deals } from "./data.js";
import { applyFilters } from "./filters.js";
import { boardView, dealView, aboutView } from "./views.js";

const app = document.getElementById("app");

const SORT_LABELS = {
  best: "best deals first",
  discount: "biggest % off",
  saving: "biggest $ saving",
  priceLow: "lowest price",
  priceHigh: "highest price",
};

const state = { q: "", category: "All", store: "All", minDiscount: 0, sort: "best", sortLabel: SORT_LABELS.best };

function readHash() {
  const h = location.hash || "#/";
  if (h.startsWith("#/deal/")) return { page: "deal", id: decodeURIComponent(h.slice(7)) };
  if (h.startsWith("#/category/")) return { page: "board", category: decodeURIComponent(h.slice(11)) };
  if (h === "#/about") return { page: "about" };
  return { page: "board" };
}

function renderBoard() {
  const list = applyFilters(deals, state);
  app.innerHTML = boardView({ ...state, sortLabel: SORT_LABELS[state.sort] }, list);
  const q = document.getElementById("q");
  q.addEventListener("input", () => { state.q = q.value; renderBoard(); keepFocus(q); });
  document.getElementById("store").addEventListener("change", (e) => { state.store = e.target.value; renderBoard(); });
  document.getElementById("mindisc").addEventListener("change", (e) => { state.minDiscount = e.target.value; renderBoard(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderBoard(); });
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      // Shareable filtered view: the category lives in the hash route.
      location.hash = chip.dataset.cat === "All" ? "#/" : "#/category/" + encodeURIComponent(chip.dataset.cat);
    });
  });
}

function keepFocus(input) {
  const next = document.getElementById("q");
  next.focus();
  next.setSelectionRange(next.value.length, next.value.length);
}

function render() {
  const route = readHash();
  if (route.page === "deal") {
    const d = deals.find((x) => x.id === route.id);
    app.innerHTML = d ? dealView(d) : `<p class="empty">That deal isn't on the board. <a href="#/">Back to all deals</a>.</p>`;
  } else if (route.page === "about") {
    app.innerHTML = aboutView();
  } else {
    if (route.category) state.category = route.category;
    renderBoard();
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
