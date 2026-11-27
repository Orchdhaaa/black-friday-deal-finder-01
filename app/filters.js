// Search, filter and sort for the deal finder. Pure functions only: no DOM
// here, so the rules are testable on their own and the views stay thin.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function saving(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

const VERDICT_RANK = { "new-low": 0, strong: 1, "check-model": 2, modest: 3 };

export function verdictRank(deal) {
  return VERDICT_RANK[deal.verdict] ?? 9;
}

export function applyFilters(deals, opts) {
  const q = (opts.q || "").trim().toLowerCase();
  const category = opts.category || "All";
  const store = opts.store || "All";
  const minDiscount = Number(opts.minDiscount || 0);
  const sort = opts.sort || "best";

  let out = deals.filter((d) => {
    if (category !== "All" && d.category !== category) return false;
    if (store !== "All" && d.store !== store) return false;
    if (discountPct(d) < minDiscount) return false;
    if (q) {
      const hay = `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });

  const by = {
    best: (a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a) || saving(b) - saving(a),
    discount: (a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a),
    saving: (a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a),
    priceLow: (a, b) => a.price - b.price,
    priceHigh: (a, b) => b.price - a.price,
  };
  out = [...out].sort(by[sort] || by.best);
  return out;
}

export function fmtPrice(n) {
  const digits = Number.isInteger(n) ? 0 : 2;
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function fmtChecked(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function boardStats(deals) {
  const totalSaving = deals.reduce((s, d) => s + saving(d), 0);
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const best = [...deals].sort((a, b) => discountPct(b) - discountPct(a))[0];
  return { count: deals.length, totalSaving, newLows, best };
}
