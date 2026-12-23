
/* KEBS.AI Revenue Leakage Assessment — engine.js
 * Pure, synchronous, dependency-free. Runs in browser (ES module / global) and Node.
 * calc_version 1.0 · matrix_version 1.0 · benchmark_version from config.
 * Contract: run(inputs, config) -> output ; render(output, config) -> block descriptors ; fmt(value, currency)
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.RLA = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  const CALC_VERSION = "1.0", MATRIX_VERSION = "1.0";

  // ---------- helpers ----------
  const isNum = v => typeof v === "number" && isFinite(v);
  function band(v, t, hib) { if (v == null) return 50; const s = [0, 25, 50, 75, 100]; for (let i = 0; i < 4; i++) { if (hib ? v >= t[i] : v <= t[i]) return s[i]; } return 100; }
  function line(value, basis) { return value == null ? { value: null, status: "not_estimated" } : Object.assign({ value, status: "computed" }, basis ? { basis } : {}); }
  function tier(s) { const r = Math.round(s / 25) * 25; return ["Maintain", "Monitor", "Improve", "Fix", "Transform"][r / 25]; }
  function tpl(str, vars) { return String(str).replace(/\{([^}]+)\}/g, (_, k) => (vars[k] == null ? "—" : vars[k])); }

  // ---------- currency ----------
  function fmt(v, cur) {
    if (v == null || !isFinite(v)) return "—";
    const sym = { INR: "₹", USD: "$", EUR: "€", GBP: "£" }[cur] || "";
    const a = Math.abs(v), sg = v < 0 ? "−" : "";
    if (cur === "INR") { if (a >= 1e7) return sg + sym + (a / 1e7).toFixed(2) + " Cr"; if (a >= 1e5) return sg + sym + (a / 1e5).toFixed(1) + " L"; return sg + sym + Math.round(a).toLocaleString("en-IN"); }
    if (a >= 1e6) return sg + sym + (a / 1e6).toFixed(2) + "M"; if (a >= 1e3) return sg + sym + Math.round(a / 1e3) + "K"; return sg + sym + Math.round(a);
  }

  // ---------- run ----------
  function run(inp, cfg) {
    const K = cfg.constants, W = cfg.weights, B = cfg.bands;
    for (const k of ["N", "R", "r", "fb", "C"]) if (!(isNum(inp[k]) && inp[k] > 0) && !(k === "fb" && inp.fb === 0)) throw new Error("InvalidInput:" + k);
    const dk = inp.dk || {}, g = k => (dk[k] || !isNum(inp[k])) ? null : inp[k];
    const N = inp.N, R = inp.R, r = inp.r, fb = inp.fb / 100, C = inp.C, H = K.H;
    const u = g("u"), b = g("b"), tc = g("tc"), uh = g("uh"), ov = g("ov"), ovp = g("ovp"), bi = g("bi"), Wv = g("Wv"), cd = g("cd"), dso = g("dso"), fa = g("fa");

    // Type 1
    const gap = bi != null ? (1 - bi / 100) * R : null, hrs = uh != null ? uh * 12 * r : null;
    let unbilled; if (gap == null && hrs == null) unbilled = line(null); else { const v = Math.max(gap ?? -1, hrs ?? -1); unbilled = line(v, (gap ?? -1) >= (hrs ?? -1) ? "billing_gap" : "hours_value"); }
    const writeoffs = line(Wv);
    const capture = line((tc != null && u != null) ? (1 - tc / 100) * K.k_capture * (u / 100) * N * H * r : null);
    // Type 2
    const overrun = line((ov != null && ovp != null) ? (ov / 100) * (ovp / 100) * R * fb : null);
    const bench = line(b != null ? (b / 100) * N * C * 12 * K.k_bench : null);
    // Type 3
    const lockedV = dso != null ? Math.max(0, dso - K.dso_bench) / 365 * R : null;
    const locked = line(lockedV), carry = line(lockedV != null ? lockedV * K.coc : null);
    const opportunity = line(u != null ? Math.max(0, K.u_target - u / 100) * N * H * r * K.k_demand : null);
    const lines = { unbilled, writeoffs, capture, overrun, bench, locked, carry, opportunity };
    const sum = arr => arr.some(l => l.status === "computed") ? arr.reduce((s, l) => s + (l.value || 0), 0) : null;
    const T1 = sum([unbilled, writeoffs, capture]), T2 = sum([overrun, bench]), T3 = carry.value;
    const exposure = (T1 || 0) + (T2 || 0) + (T3 || 0);
    const leakRatePct = T1 != null ? +(T1 / R * 100).toFixed(1) : null;
    const inconsistent = (T1 != null && T1 > R * 0.25) || (T2 != null && T2 > R * 0.5) || (N * C * 12 > R);

    // Score
    const wr = Wv != null ? Wv / R * 100 : null;
    const dims = {
      sales: band(wr, B.wr, false),
      util: (band(u, B.u, true) + band(b, B.b, false)) / 2,
      ts: band(tc, B.tc, true),
      deliv: band(ov, B.ov, false),
      rev: band(cd, B.cd, false),
      bill: (band(bi, B.bi, true) + band(wr, B.wr, false)) / 2,
      coll: band(dso, B.dso, false),
      fc: band(fa, B.fa, true)
    };
    const total = Math.round(Object.keys(W).reduce((s, k) => s + W[k] * dims[k], 0));
    const bandOf = s => s <= 20 ? "Healthy" : s <= 40 ? "Needs improvement" : s <= 60 ? "At risk" : s <= 80 ? "High risk" : "Critical";
    const stages = {}; for (const st in cfg.matrix.stages) { const ks = cfg.matrix.stages[st]; stages[st] = Math.round(ks.reduce((a, k) => a + W[k] * dims[k], 0) / ks.reduce((a, k) => a + W[k], 0)); }

    // Confidence
    const keys = ["u", "b", "tc", "uh", "ov", "ovp", "bi", "Wv", "cd", "dso", "fa"];
    const unknown = keys.filter(k => g(k) == null);
    const ratio = (keys.length - unknown.length + 6) / (keys.length + 6);
    const level = inconsistent ? "low" : ratio >= 0.9 ? "high" : ratio >= 0.7 ? "medium" : "low";

    // Amount per dimension
    const isUnknown = k => ({ sales: ['Wv'], util: ['u', 'b'], ts: ['tc'], deliv: ['ov'], rev: ['cd'], bill: ['bi', 'uh'], coll: ['dso'], fc: ['fa'] })[k].every(i => unknown.includes(i));
    const amt = { sales: writeoffs, util: bench, ts: capture, deliv: overrun, rev: line(null), bill: unbilled, coll: carry, fc: line(null) };

    // Ranking (Matrix C, v1.1): rank by how far each area is from the leading benchmark, not by absolute size.
    const L = cfg.leading || { bill: 0.02, sales: 0.01, tc: 0.98 };
    const excess = {
      bill: unbilled.value != null ? Math.max(0, unbilled.value - L.bill * R) : 0,
      sales: Wv != null ? Math.max(0, Wv - L.sales * R) : 0,
      ts: (tc != null && u != null) ? Math.max(0, L.tc - tc / 100) * K.k_capture * (u / 100) * N * H * r : 0,
      deliv: (ov != null && ovp != null) ? Math.max(0, (ov / 100) * (ovp / 100) - 0.10 * 0.069) * R * fb : 0,
      util: b != null ? Math.max(0, b - 5) / 100 * N * C * 12 * K.k_bench : 0,
      coll: dso != null ? Math.max(0, dso - 40) / 365 * R * K.coc : 0,
      rev: 0, fc: 0
    };
    const prio = k => dims[k] + Math.min(40, excess[k] / R * 1000);   // 1% of revenue above leaders adds 10 points
    const base = Object.keys(W).filter(k => dims[k] > 0 && !isUnknown(k)).map(k => ({ k, w: prio(k), a: excess[k] })).sort((x, y) => y.w - x.w || y.a - x.a);
    const MONEY = ["bill", "sales", "ts"];
    const moneyRank = T1 != null ? base.filter(d => MONEY.includes(d.k) && d.a > 0).sort((x, y) => y.a - x.a) : [];
    const weak = base.filter(d => dims[d.k] >= 50);
    let verdict = moneyRank.slice(0, 2).map(d => d.k), verdictMode = "money";
    if (verdict.length < 2) { const extra = weak.filter(d => !verdict.includes(d.k)).map(d => d.k); if (verdict.length === 0) verdictMode = extra.length ? "controls" : "hold"; verdict = verdict.concat(extra).slice(0, 2); }
    if (verdict.length === 1 && verdictMode === "money" && moneyRank.length === 1) verdictMode = "money1";
    const pref = (cfg.matrix.roles[inp.role] || []);
    const rest = base.filter(d => !verdict.includes(d.k));
    const rolePick = rest.filter(d => pref.includes(d.k) && dims[d.k] >= 25).sort((x, y) => y.w - x.w || y.a - x.a)[0];
    const maxS = Math.max(0, ...rest.map(d => dims[d.k]));
    const worstRest = maxS >= 75 ? rest.filter(d => dims[d.k] === maxS)[0] : null;   // rest is already in priority order
    const third = worstRest || rolePick;
    const findings = verdict.concat(third ? [third.k] : []).concat(rest.filter(d => !third || d.k !== third.k).map(d => d.k)).slice(0, 3);

    // Text (Matrix B)
    const cur = inp.currency || "INR", D = cfg.matrix.dims, vars = Object.assign({}, Object.fromEntries(Object.entries(inp).map(([k, v]) => [k, typeof v === "number" && isFinite(v) ? Math.round(v * 10) / 10 : v])), { wr: wr != null ? wr.toFixed(1) : null, late: tc != null ? Math.round((100 - tc) * 10) / 10 : null, uninv: bi != null ? Math.round((100 - bi) * 10) / 10 : null });
    const short = k => D[k].short;
    const vA = verdict[0] ? short(verdict[0]) : null, vB = verdict[1] ? short(verdict[1]) : null;
    const lk = T1 != null ? fmt(T1, cur) : null;
    let verdictText;
    if (verdict.length === 0) verdictText = lk ? "Your controls hold. Leakage is about " + lk + " a year, inside the leading range." : "Your controls hold on every measure you gave.";
    else if (verdictMode === "controls") verdictText = lk ? "Leakage is about " + lk + " a year, close to leading firms. Your weak points are " + vA + (vB ? " and " + vB : "") + "." : "Your leak risk is " + total + " of 100. The weak points are " + vA + (vB ? " and " + vB : "") + ".";
    else if (lk && moneyRank.length >= 2) verdictText = tpl(cfg.copy.verdict_money, { amt: lk, a: vA, b: vB });
    else if (lk) verdictText = "You're leaking about " + lk + " a year, mostly in " + vA + "." + (vB ? " Your other weak point is " + vB + "." : "");
    else verdictText = tpl(cfg.copy.verdict_score, { score: total, a: vA, b: vB || vA });
    const worst = base[0];
    if (worst && verdictMode !== "controls" && !verdict.includes(worst.k) && dims[worst.k] >= 75) verdictText += " Your weakest control is " + short(worst.k) + ".";
    const findingText = findings.map(k => {
      const d = D[k], t = tier(dims[k]), n = { Monitor: 1, Improve: 2, Fix: 3, Transform: 4 }[t] || 1;
      const unknownVar = (d.yours.match(/\{(\w+)\}/g) || []).some(m => vars[m.slice(1, -1)] == null);
      return { key: k, title: d.plain, tier: t, score: dims[k],
        yours: unknownVar ? d.yours_fallback : tpl(d.yours, vars),
        amount: amt[k].status === "computed" ? fmt(amt[k].value, cur) : null,
        amountNote: k === "coll" ? "in carrying cost" : "",
        benchmark: d.benchmark, good: d.good, kebs: d.kebs.slice(0, n), shot: d.shot, d30: d.d30 };
    });
    const notEstimated = Object.keys(lines).filter(k => lines[k].status === "not_estimated").map(k => ({ line: k, needs: cfg.matrix.needs[k] }));
    notEstimated.push({ line: "rev_exposure", needs: "contract mix" });

    return {
      versions: { calc: CALC_VERSION, benchmark: cfg.benchmark_version, matrix: MATRIX_VERSION },
      currency: cur, lines,
      totals: { T1, T2, T3, exposure, leakRatePct, exposureRange: level === "low" ? [exposure * 0.7, exposure * 1.3] : null },
      score: { total, band: bandOf(total), dims, stages, tiers: Object.fromEntries(Object.keys(dims).map(k => [k, tier(dims[k])])) },
      confidence: { level, ratio: +ratio.toFixed(3), unknown, inconsistent },
      ranking: { verdict, findings },
      text: { verdict: verdictText, findings: findingText },
      notEstimated
    };
  }

  // ---------- simulate (TR-10) ----------
  function simulate(inp, cfg, changes) {
    const K = cfg.constants, dk = inp.dk || {}, g = k => (dk[k] || !isNum(inp[k])) ? null : inp[k];
    const u = g("u") ?? cfg.benchmarks.util.avg, tc0 = g("tc") ?? 80, dso0 = g("dso") ?? cfg.constants.dso_bench + 15;
    const cap = t => (1 - t / 100) * K.k_capture * (u / 100) * inp.N * K.H * inp.r;
    const lock = d => Math.max(0, d - K.dso_bench) / 365 * inp.R;
    return { tc: { before: cap(tc0), after: cap(changes.tc ?? tc0), from: tc0, to: changes.tc ?? tc0 }, dso: { before: lock(dso0), after: lock(changes.dso ?? dso0), from: dso0, to: changes.dso ?? dso0 } };
  }

  // ---------- render (Matrix A) ----------
  function render(out, cfg) {
    const has = k => out.lines[k] && out.lines[k].status === "computed";
    const blocks = [];
    blocks.push({ key: "verdict", variant: out.totals.T1 != null ? "money" : "score", data: { text: out.text.verdict } });
    if (out.totals.T1 != null) blocks.push({ key: "leakrate", data: { pct: out.totals.leakRatePct, avg: cfg.benchmarks.leak.avg, lead: cfg.benchmarks.leak.lead } });
    blocks.push({ key: "numbers", data: { T1: out.totals.T1, T2: out.totals.T2, locked: out.lines.locked.value, opportunity: out.lines.opportunity.value } });
    blocks.push({ key: "confidence", data: out.confidence });
    blocks.push({ key: "stages", data: { stages: out.score.stages, dims: out.score.dims, score: out.score.total, band: out.score.band } });
    blocks.push({ key: "chain", data: cfg.matrix.chain.map(([n, k]) => ({ name: n, dim: k, score: out.score.dims[k], amount: (cfg.matrix.chain_money.includes(n) && out.lines[cfg.matrix.dim_line[k]] && out.lines[cfg.matrix.dim_line[k]].status === "computed") ? out.lines[cfg.matrix.dim_line[k]].value : null })) });
    blocks.push({ key: "benchmark", data: cfg.matrix.benchmark_rows });
    if (!out.confidence.unknown.includes("tc") || !out.confidence.unknown.includes("dso")) blocks.push({ key: "whatif", data: { tcKnown: !out.confidence.unknown.includes("tc"), dsoKnown: !out.confidence.unknown.includes("dso") } });
    const allUnknown = out.confidence.unknown.length >= 11;
    if (out.ranking.findings.length && !allUnknown) { blocks.push({ key: "findings", data: out.text.findings }); blocks.push({ key: "d30", data: out.text.findings.map(f => f.d30) }); }
    else blocks.push({ key: "need_inputs", data: { inputs: ["tc", "u", "dso"], labels: ["timesheets submitted on time", "billable utilization", "days sales outstanding"] } });
    blocks.push({ key: "not_estimated", data: out.notEstimated });
    if (out.totals.T1 != null) blocks.push({ key: "bridge", data: { T1: out.totals.T1, lines: out.lines } });
    if (has("opportunity")) blocks.push({ key: "opportunity", data: { value: out.lines.opportunity.value } });
    return blocks;
  }

  return { run, render, simulate, fmt, tier, CALC_VERSION, MATRIX_VERSION };
});


;(function(){

const CFG = {"benchmark_version": "SPI-2026", "config_version": "2026.12.1", "constants": {"H": 1800, "k_capture": 0.1, "k_bench": 0.5, "k_demand": 0.5, "coc": 0.12, "dso_bench": 44.3, "u_target": 0.75}, "weights": {"sales": 0.1, "util": 0.15, "ts": 0.15, "deliv": 0.15, "rev": 0.1, "bill": 0.15, "coll": 0.1, "fc": 0.1}, "bands": {"wr": [1, 2, 4, 6], "u": [75, 70, 65, 60], "b": [5, 10, 15, 20], "tc": [98, 95, 90, 80], "ov": [10, 20, 30, 40], "cd": [5, 10, 15, 25], "bi": [98, 95, 90, 85], "dso": [40, 45, 55, 70], "fa": [95, 90, 85, 75]}, "benchmarks": {"util": {"avg": 66.4, "lead": 75}, "overrun": {"avg": 10.7, "lead": 6.9}, "leak": {"avg": 4.5, "lead": 3.6}, "dso": {"avg": 44.3, "lead": 40}, "source": "SPI Research, 2026 Professional Services Maturity Benchmark (2025 performance, 509 firms)"}, "copy": {"verdict_money": "You're leaking about {amt} a year, mostly in {a} and {b}.", "verdict_score": "Your leak risk is {score} of 100. The weak points are {a} and {b}.", "leakrate": "That's {pct}% of revenue. The industry average is {avg}%; the best-run firms keep it at {lead}%.", "conf_full": "Based on all 15 of your answers. Estimates, not an audit.", "conf_partial": "Based on {n} of your 15 answers. Skipped lines are left out, not guessed.", "footer": "KEBS.AI proposes; your team decides."}, "matrix": {"stages": {"Sell": ["sales", "fc"], "Deliver": ["util", "ts", "deliv"], "Collect": ["rev", "bill", "coll"]}, "chain": [["Lead", "fc"], ["Opportunity", "sales"], ["Quote", "sales"], ["Project", "deliv"], ["Allocation", "util"], ["Timesheet", "ts"], ["Revenue", "rev"], ["Invoice", "bill"], ["Collection", "coll"]], "chain_money": ["Quote", "Project", "Allocation", "Timesheet", "Invoice", "Collection"], "dim_line": {"sales": "writeoffs", "util": "bench", "ts": "capture", "deliv": "overrun", "rev": null, "bill": "unbilled", "coll": "carry", "fc": null}, "roles": {"CFO": ["coll", "bill", "rev"], "COO": ["deliv", "ts", "util"], "Delivery Head": ["deliv", "ts", "util"], "RMG Head": ["util", "ts"], "CRO / Sales Head": ["sales", "fc"], "CEO": []}, "needs": {"unbilled": "billable work invoiced % or unbilled hours", "writeoffs": "annual write-offs", "capture": "timesheet compliance and utilization", "overrun": "overrun % and average overrun", "bench": "bench %", "locked": "DSO", "carry": "DSO", "opportunity": "utilization"}, "benchmark_rows": [{"label": "Billable utilization", "input": "u", "unit": "%", "avg": 66.4, "lead": 75, "hib": true}, {"label": "Average project overrun", "input": "ovp", "unit": "%", "avg": 10.7, "lead": 6.9, "hib": false}, {"label": "Revenue leakage", "input": "leakRatePct", "unit": "%", "avg": 4.5, "lead": 3.6, "hib": false}, {"label": "Days to get paid", "input": "dso", "unit": " days", "avg": 44.3, "lead": 40, "hib": false}], "dims": {"sales": {"plain": "Deals are priced and scoped before they close", "short": "deal pricing", "yours": "Write-offs are {wr}% of revenue.", "yours_fallback": "Write-off level not given.", "benchmark": "Leading firms keep write-offs under 1% of revenue.", "good": "Every quote checked against the rate card and margin floor before Closed Won.", "kebs": ["Pipeline and discount reports", "Quote (CPQ) with rate card", "Opportunity Check Gate; quote approval before Closed Won", "Kaïs deal recommendations; Early-Start Quote controls"], "shot": {"screen": "Quote (CPQ)", "caption": "Rate-card check on a quote line", "annotation": "your discount flagged here", "asset": "shots/quote.png"}, "d30": "Rate-card governance on every new quote"}, "util": {"plain": "Your people are booked, not benched", "short": "bench and utilization", "yours": "{b}% of your billable people are on the bench and utilization is {u}%.", "yours_fallback": "Bench and utilization not given.", "benchmark": "The industry averages 66.4% utilization; leading firms run 75%+. Most of the gap is bench, not demand.", "good": "Only hard bookings count; anyone under 50% for 14 days is flagged and matched to open demand.", "kebs": ["Utilization and bench reports", "RMG Workspace: hard bookings fill demand", "Bench rule alerts (14 days); Planning Board", "Kaïs fit engine proposes matches, RMG decides"], "shot": {"screen": "RMG Workspace", "caption": "Bench view with open demand", "annotation": "your bench listed here", "asset": "shots/rmg.png"}, "d30": "Bench visible daily, matched to open demand"}, "ts": {"plain": "Hours are captured on time", "short": "timesheets", "yours": "{late}% of your timesheets arrive late.", "yours_fallback": "Timesheet compliance not given.", "benchmark": "Firms with daily capture run above 95% on-time; the gap is usually approval, not entry.", "good": "Time is captured daily, blocked without an allocation, and approved on an SLA.", "kebs": ["Timesheet compliance report", "Kaïs Timesheet Agent: timer and Remind nudges", "My Approvals SLAs; \"No allocation, no time\"", "Timer and auto-draft; unattributed hours surfaced"], "shot": {"screen": "Kaïs Timesheet Agent", "caption": "Remind nudge and missing-hours panel", "annotation": "your late timesheets flagged here", "asset": "shots/timesheet.png"}, "d30": "Daily time capture with reminders and approval SLAs"}, "deliv": {"plain": "Projects finish inside budget", "short": "project overruns", "yours": "{ov}% of your projects run over budget, by {ovp}% on average.", "yours_fallback": "Overrun rate not given.", "benchmark": "SPI's 2026 average overrun is 10.7%; leaders hold it under 7%.", "good": "Budget versus actual visible weekly; every Fixed Bid milestone tracked; scope change is a new quote version.", "kebs": ["Project health report", "Project Financials: budget versus actual, variance flags", "Mandatory milestones on Fixed Bid; Lifecycle Governance checklists", "Kaïs EAC/ETC forecast; scope change as quote version"], "shot": {"screen": "Project Financials", "caption": "Budget versus actual with variance flag", "annotation": "your overrun flagged in week 2", "asset": "shots/financials.png"}, "d30": "Budget vs actual on every live project"}, "rev": {"plain": "Revenue is recognized promptly", "short": "period close", "yours": "You close the period {cd} days after it ends.", "yours_fallback": "Close time not given.", "benchmark": "Leading firms close in under 5 days because recognition is derived, not reconciled.", "good": "Recognition rules set per contract at creation; close is a checklist, not a hunt.", "kebs": ["Recognized revenue report", "Recognition rules by project type", "Period close workspace and close policy", "Accrual derived per quote position; Kaïs close assistant"], "shot": {"screen": "Period close workspace", "caption": "Close checklist by project type", "annotation": "your close tracked here", "asset": "shots/close.png"}, "d30": "Close checklist with recognition rules per contract"}, "bill": {"plain": "Everything earned gets invoiced", "short": "unbilled work", "yours": "{uninv}% of billable work never reaches an invoice.", "yours_fallback": "Share of billable work invoiced not given.", "benchmark": "Leaders keep total leakage at 3.6% of revenue, and uninvoiced work is the largest single line in it.", "good": "Invoices generated from approved hours and milestones the moment a period closes.", "kebs": ["Unbilled / WIP report", "To Invoice from recognized revenue", "Billing schedules; holds and adjustments as linked records", "Kaïs invoice preparation"], "shot": {"screen": "To Invoice", "caption": "Approved-but-uninvoiced work queue", "annotation": "your unbilled work listed here", "asset": "shots/toinvoice.png"}, "d30": "Approved work queued for invoice at period close"}, "coll": {"plain": "Invoices get paid on time", "short": "collections", "yours": "Customers pay in {dso} days.", "yours_fallback": "Days sales outstanding not given.", "benchmark": "Industry DSO is 44 days; leaders are under 40. The difference is almost always ownership, not customers.", "good": "Every overdue invoice has a named owner and a reminder cadence from day one.", "kebs": ["AR aging report", "Receivables aging and DSO on the Executive Workspace", "CTAs to account owners; reminder cadence", "Kaïs collection-risk early warning"], "shot": {"screen": "Executive Workspace", "caption": "Receivables aging with owners", "annotation": "your 60+ day invoices here", "asset": "shots/receivables.png"}, "d30": "Named owner and reminder cadence on every overdue invoice"}, "fc": {"plain": "You can see next quarter coming", "short": "forecasting", "yours": "Your forecast lands within {fa}% of actual.", "yours_fallback": "Forecast accuracy not given.", "benchmark": "High performers forecast within 5%.", "good": "One forecast built from pipeline, capacity and delivery on the same numbers.", "kebs": ["Forecast versus actual report", "PM monthly forecast input", "Executive Workspace Control Tower", "Kaïs stated versus modeled confidence; early-warning CTAs"], "shot": {"screen": "Executive Workspace", "caption": "Stated versus modeled forecast confidence", "annotation": "your forecast gap shows here", "asset": "shots/forecast.png"}, "d30": "One forecast view for leadership"}}}, "flags": {"rla.enabled": true, "rla.refine": false, "rla.ai_commentary": false}};
/* Product screenshots for findings and the PDF. Add one entry per asset, as a data URI or an https URL: 'shots/quote.png': 'data:image/png;base64,...' */
const SHOTS = {"shots/forecast.png": "/wp-content/uploads/kebs-assets/rla/shots/forecast.jpg", "shots/receivables.png": "/wp-content/uploads/kebs-assets/rla/shots/receivables.jpg", "shots/toinvoice.png": "/wp-content/uploads/kebs-assets/rla/shots/toinvoice.jpg", "shots/close.png": "/wp-content/uploads/kebs-assets/rla/shots/close.jpg", "shots/financials.png": "/wp-content/uploads/kebs-assets/rla/shots/financials.jpg", "shots/timesheet.png": "/wp-content/uploads/kebs-assets/rla/shots/timesheet.jpg", "shots/rmg.png": "/wp-content/uploads/kebs-assets/rla/shots/rmg.jpg", "shots/quote.png": "/wp-content/uploads/kebs-assets/rla/shots/quote.jpg"};
const GAP = {sales:'deals priced or scoped after they close', util:'people on the bench', ts:'hours captured late', deliv:'projects running over budget', rev:'slow revenue recognition', bill:'earned work not invoiced', coll:'invoices paid late', fc:'forecasting next quarter'};
window.__RLA_GAP = GAP;
const buildReport = (() => {
  const cfg = CFG, fs = {existsSync: () => false}, path = {join: () => ''}, __dirname = '';
  const TEMPLATE_VERSION = "v2.1";

function esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
const col = s => s <= 25 ? "#15803D" : s <= 50 ? "#B45309" : "#B91C1C";
const tag = s => s <= 25 ? "OK" : s <= 50 ? "Watch" : "Act";
const tone = s => s <= 25 ? ["#E3F4E9", "#17663A", "#BFE3CB"] : s <= 50 ? ["#FBECD9", "#8A4A0C", "#F0D1A8"] : ["#FDEAEA", "#B3242C", "#F5C2C2"];
const chip = s => `<span class="chip" style="background:${tone(s)[0]};color:${tone(s)[1]}">${tag(s)}</span>`;

const LINE_NAME = { rev_exposure: "Revenue recognition exposure", unbilled: "Work never invoiced", writeoffs: "Write-offs", capture: "Hours never captured", overrun: "Project overruns", bench: "Bench cost", locked: "Cash locked in receivables", carry: "Carrying cost", opportunity: "Capacity opportunity" };
function buildHtml(inp, out, blocks) {
  const cur = out.currency, f = v => RLA.fmt(v, cur), B = Object.fromEntries(blocks.map(b => [b.key, b.data]));
  const today = inp.date || new Date().toISOString().slice(0, 10);
  const company = esc(inp.company || "Your organization"), contact = inp.contact ? `${esc(inp.contact)}${inp.role ? ", " + esc(inp.role) : ""} · ` : "";
  const confLine = out.confidence.unknown.length ? cfg.copy.conf_partial.replace("{n}", 15 - out.confidence.unknown.length) : cfg.copy.conf_full;
  const css = `@page{size:A4;margin:0}:root{--brand:#1B9D8B;--bt:#0F7A6C;--ink:#0C2026;--muted:#4D6266;--line:#E1EAEB;--canvas:#F4F8F8;--navy:#0C2026;--acc:#6FD1C3;--g:#15803D;--a:#B45309;--r:#B91C1C}
*{box-sizing:border-box;letter-spacing:0!important}body{margin:0;font-family:'DM Sans',system-ui,sans-serif;color:var(--ink);font-size:10.5pt;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{text-align:left;width:210mm;height:297mm;padding:18mm 18mm 20mm;page-break-after:always;position:relative;overflow:hidden;background:#fff}.pg:last-child{page-break-after:auto}
.ft{position:absolute;left:18mm;right:18mm;bottom:9mm;font-size:8pt;color:var(--muted);display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding-top:6px;white-space:nowrap}
h1{font-size:28pt;margin:0;line-height:1.12;font-weight:700}h2{font-size:18pt;margin:4px 0 6px;line-height:1.22;font-weight:700;max-width:165mm}h3{font-size:11.5pt;margin:0 0 4px;font-weight:700}
.k{font-size:8pt;text-transform:uppercase;color:var(--bt);font-weight:700;word-spacing:2px}.muted{color:var(--muted);font-size:9pt}.lead{font-size:11pt;max-width:150mm;margin:0;color:var(--muted)}
table{width:100%;border-collapse:collapse;font-size:9.5pt}td,th{padding:6px 6px;border-bottom:1px solid var(--line);vertical-align:middle}th{font-size:7.5pt;text-transform:uppercase;color:var(--muted);font-weight:700;text-align:left;border-bottom:1px solid #C9D6D8}.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.chip{display:inline-block;font-size:7.5pt;font-weight:700;padding:1px 6px;border-radius:4px;line-height:1.6;vertical-align:middle}
.st{display:flex;gap:10px;margin-top:12px}.st>div{flex:1;border:1px solid var(--line);border-radius:10px;padding:11px 13px}.st h3{display:flex;justify-content:space-between;align-items:center;gap:8px}.st h3 em{font-style:normal;font-size:13pt}.bar{height:6px;background:var(--line);border-radius:3px;margin:7px 0 8px;overflow:hidden}.bar i{display:block;height:6px}
.chain{display:flex;gap:6px;margin-top:18px}.chain>div{flex:1;min-width:0;text-align:center;font-size:7.6pt;font-weight:700;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:8px;padding:0 3px 9px;line-height:1.3;overflow:hidden}.chain i{display:block;height:3px;margin:0 -3px 8px}.chain small{display:block;font-weight:600;font-size:7.5pt;margin-top:5px}.chain u{display:block;text-decoration:none;font-weight:500;font-size:7.5pt;color:var(--muted);margin-top:2px;font-variant-numeric:tabular-nums}
.find{display:flex;gap:14px;margin-top:10px;page-break-inside:avoid;font-size:9.5pt;line-height:1.42}.find>div:first-child{flex:1.15}.find .yours{font-size:10.5pt;margin:2px 0 6px}
.bm{border-left:3px solid var(--brand);padding-left:9px;font-size:9pt;color:var(--muted);margin:5px 0}.lbl{font-size:7.5pt;text-transform:uppercase;color:var(--bt);font-weight:700;margin-top:6px}
.shot{flex:1;border:1px solid var(--line);border-radius:10px;background:var(--canvas);padding:10px 12px;position:relative}.shot img{width:100%;border-radius:6px;margin-top:6px;border:1px solid var(--line)}.shot .t{font-weight:600;font-size:9.5pt;margin-top:2px;line-height:1.3}.shot .m{margin-top:10px;display:flex;flex-direction:column;gap:5px}.shot .m i{display:block;height:7px;border-radius:4px;background:#DADADA}.shot .ann{display:inline-block;margin-top:8px;background:var(--bt);color:#fff;font-size:8pt;font-weight:600;padding:3px 9px 5px;border-radius:5px;line-height:1.4}
.box{background:var(--canvas);border-radius:10px;padding:12px 14px}.hero{display:flex;gap:12px;margin:14px 0 0;padding:0;min-height:0;align-items:stretch;text-align:left}.hero *{text-align:left}.hero .big{flex:1;background:var(--navy);color:#fff;border-radius:12px;padding:16px 18px;display:flex;flex-direction:column}.hero .big b{display:block;font-size:30pt;line-height:1.05;color:var(--acc);margin-top:8px;font-variant-numeric:tabular-nums}.hero .big span{font-size:9.5pt;line-height:1.45;color:#C9D9DC;display:block;margin-top:auto;padding-top:10px}.hero .sec{flex:1.25;display:flex;flex-direction:column;gap:6px}.hero .sec>div{border:1px solid var(--line);border-radius:10px;padding:8px 12px;display:grid;grid-template-columns:27mm 1fr;align-items:center;column-gap:10px;flex:1}.hero .sec b.v{font-size:14pt;white-space:nowrap;font-variant-numeric:tabular-nums}.hero .sec .d{font-size:8.5pt;color:var(--muted);line-height:1.35}.hero .sec .d b{display:block;font-size:9.5pt;color:var(--ink)}
.dim{display:flex;justify-content:space-between;gap:8px;font-size:8.5pt;color:var(--muted);padding:4px 0;border-top:1px solid var(--line);line-height:1.35}.dim b{font-variant-numeric:tabular-nums;min-width:22px;text-align:right}
.lg{display:flex;align-items:center;gap:14px;font-size:8pt;color:var(--muted);margin-top:10px}.lg i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px}.lg span{display:inline-flex;align-items:center}
.toc{position:absolute;left:18mm;right:18mm;bottom:50mm;border-top:1px solid rgba(255,255,255,.18);padding-top:12px}.toc .k{color:var(--acc)}.toc ol{margin:8px 0 0;padding-left:0;list-style:none;columns:2;column-gap:20px;font-size:10.5pt;line-height:1.7}.toc li{break-inside:avoid;color:#E6EEF0}.toc li span{color:var(--acc);margin-right:8px;font-variant-numeric:tabular-nums}
.ans td:first-child{color:var(--muted);width:62%}.ans td{padding:4.5px 6px}.ans td.n{font-weight:600}.ans .grp td{padding-top:11px;font-size:7.5pt;text-transform:uppercase;color:var(--bt);font-weight:700;border-bottom:0}
.cta{margin-top:12mm;background:var(--navy);color:#fff;border-radius:12px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px}.cta .btn{background:var(--brand);color:#fff;font-weight:700;padding:9px 16px 11px;border-radius:8px;font-size:10.5pt;white-space:nowrap}
.cover{background:linear-gradient(160deg,#123A3D 0%,#0C2026 55%);color:#fff}`;
  const ft = (n, t) => `<div class="ft"><span>KEBS.AI · ${company} · Estimates from your own answers, not an audit.</span><span>${n} / ${t}</span></div>`;
  const pages = [];

  // 1 Cover
  pages.push(`<div class="pg cover"><svg style="height:11mm;width:auto;display:block" viewBox="0 0 831.91 231.73" aria-hidden="true" focusable="false"><path fill="#1B9D8B" d="M97.17 0L68.58 28.59L68.58 69.6A10.02 10.02 0 0 1 56.82 79.48L24.68 73.81L0 98.49L55.9 108.35A35.16 35.16 0 0 0 97.17 73.72ZM110.31 0L138.9 28.59L138.9 69.6A10.02 10.02 0 0 0 150.66 79.48L182.8 73.81L207.48 98.49L151.58 108.35A35.16 35.16 0 0 1 110.31 73.72ZM97.17 231.73L68.58 203.13L68.58 162.12A10.02 10.02 0 0 0 56.82 152.25L24.68 157.92L0 133.24L55.9 123.38A35.16 35.16 0 0 1 97.17 158.01ZM110.31 231.73L138.9 203.13L138.9 162.12A10.02 10.02 0 0 1 150.66 152.25L182.8 157.92L207.48 133.24L151.58 123.38A35.16 35.16 0 0 0 110.31 158.01Z" /><path fill="#FFFFFF" d="M246.16 174V61.28H269.99V110.98H271.47L312.04 61.28H340.6L298.77 111.75L341.1 174H312.59L281.71 127.65L269.99 141.96V174ZM352.07 174V61.28H428.02V80.93H375.9V107.79H424.11V127.43H375.9V154.35H428.24V174ZM446.03 174V61.28H491.16Q503.6 61.28 511.91 64.97Q520.22 68.65 524.41 75.18Q528.59 81.7 528.59 90.17Q528.59 96.78 525.95 101.76Q523.3 106.74 518.71 109.9Q514.11 113.07 508.22 114.39V115.49Q514.66 115.77 520.31 119.12Q525.95 122.48 529.47 128.51Q532.99 134.53 532.99 142.85Q532.99 151.82 528.56 158.83Q524.13 165.85 515.49 169.92Q506.85 174 494.19 174ZM469.86 154.51H489.29Q499.25 154.51 503.82 150.69Q508.39 146.86 508.39 140.48Q508.39 135.8 506.13 132.22Q503.88 128.65 499.72 126.61Q495.57 124.57 489.84 124.57H469.86ZM469.86 108.45H487.53Q492.43 108.45 496.25 106.71Q500.08 104.98 502.31 101.79Q504.54 98.59 504.54 94.14Q504.54 88.03 500.22 84.28Q495.9 80.54 487.97 80.54H469.86ZM608.63 93.7Q607.97 87.04 602.96 83.35Q597.95 79.66 589.37 79.66Q583.53 79.66 579.51 81.29Q575.5 82.91 573.38 85.77Q571.26 88.63 571.26 92.27Q571.15 95.29 572.55 97.55Q573.96 99.81 576.43 101.43Q578.91 103.05 582.16 104.24Q585.4 105.42 589.09 106.24L599.22 108.67Q606.59 110.32 612.76 113.07Q618.92 115.82 623.43 119.84Q627.95 123.86 630.45 129.31Q632.96 134.75 633.01 141.8Q632.96 152.15 627.76 159.71Q622.55 167.28 612.79 171.44Q603.02 175.59 589.26 175.59Q575.61 175.59 565.51 171.41Q555.41 167.23 549.77 159Q544.13 150.77 543.85 138.61H566.91Q567.3 144.28 570.19 148.05Q573.08 151.82 577.95 153.71Q582.82 155.61 588.98 155.61Q595.04 155.61 599.52 153.85Q604.01 152.09 606.48 148.95Q608.96 145.82 608.96 141.74Q608.96 137.95 606.73 135.36Q604.5 132.77 600.24 130.96Q595.97 129.14 589.81 127.65L577.53 124.57Q563.28 121.11 555.02 113.73Q546.77 106.35 546.82 93.86Q546.77 83.62 552.3 75.97Q557.83 68.32 567.52 64.03Q577.2 59.74 589.53 59.74Q602.08 59.74 611.46 64.03Q620.85 68.32 626.08 75.97Q631.31 83.62 631.47 93.7Z" /><path fill="#1B9D8B" d="M661.26 175.43Q655.81 175.43 651.93 171.55Q648.05 167.67 648.05 162.22Q648.05 156.82 651.93 152.97Q655.81 149.12 661.26 149.12Q666.55 149.12 670.51 152.97Q674.47 156.82 674.47 162.22Q674.47 165.85 672.63 168.85Q670.78 171.85 667.81 173.64Q664.84 175.43 661.26 175.43ZM712.57 174H687.04L725.95 61.28H756.66L795.52 174H769.98L741.74 87.04H740.86ZM710.98 129.69H771.3V148.29H710.98ZM831.91 61.28V174H808.08V61.28Z" /></svg>
<div style="margin-top:40mm"><div class="k" style="color:#6FD1C3">Revenue Leakage Assessment</div><h1 style="margin-top:10px">${esc(B.verdict.text).replace(/(₹|\$|€|£)[\d.,]+ ?(Cr|L|M|K)?/, m => `<span style="color:#6FD1C3">${m}</span>`)}</h1>
${B.leakrate ? `<p style="font-size:13pt;color:#C9D9DC;max-width:150mm;margin-top:16px">${esc(cfg.copy.leakrate.replace("{pct}", B.leakrate.pct).replace("{avg}", B.leakrate.avg).replace("{lead}", B.leakrate.lead))}</p>` : `<p style="font-size:13pt;color:#C9D9DC;max-width:150mm;margin-top:16px">A money figure for your leakage needs three more numbers. The control picture is clear enough to act on.</p>`}</div>
<div class="toc"><div class="k">Inside this report</div><ol>${[["2", "Your business in three stages"], ["3", B.findings ? "Three things to fix first" : "What is needed to go further"], ["4", "What if you fixed two things"], ["5", "Your first 30 days on KEBS.AI"], ["6", "Your answers"]].map(([n, t]) => `<li><span>${n}</span>${t}</li>`).join("")}</ol></div>
<div style="position:absolute;bottom:22mm;left:18mm;right:18mm"><div style="font-size:11pt">Prepared for <b>${contact}${company}</b></div><div style="font-size:9pt;color:#A3BDC1;margin-top:4px;line-height:1.45">${today} · ${esc(confLine)} · Benchmark: ${esc(cfg.benchmarks.source)}</div></div></div>`);

  // 2 Your business
  const S = B.stages, stName = { Sell: "Sell", Deliver: "Deliver", Collect: "Collect" };
  const worst = Object.entries(S.stages).sort((a, b) => b[1] - a[1])[0][0], best = Object.entries(S.stages).sort((a, b) => a[1] - b[1])[0][0];
  const nums = B.numbers, numCell = (v, l) => `<div><b>${v == null ? "—" : f(v)}</b><span>${l}</span></div>`;
  const tie = S.stages[worst] === S.stages[best];
  pages.push(`<div class="pg"><div class="k">Your business in three stages</div><h2>${tie ? "Every stage scored the same. More of your numbers are needed to tell them apart." : `${worst} is where it leaks. ${best} is holding up best.`}</h2>
<p class="lead">${nums.T1 != null ? "One number is revenue lost. The other three are different kinds of money, so they are never added to it." : "The numbers that could be estimated are shown; a dash means the input it needs was skipped."}</p>
<div class="hero"><div class="big"><div class="k" style="color:#6FD1C3">Revenue lost each year</div><b>${nums.T1 == null ? "—" : f(nums.T1)}</b><span>Hours never captured, work never invoiced, and write-offs. Gone unless the control changes.</span></div>
<div class="sec">${[[nums.T2, "Cost you absorb each year", "overruns and bench; margin, not revenue"], [nums.locked, "Cash locked in receivables", "released once when invoices are paid sooner"], [nums.opportunity, "Capacity you could sell", "only becomes revenue if demand exists"]].map(([v, l, h]) => `<div><b class="v">${v == null ? "—" : f(v)}</b><div class="d"><b>${l}</b>${h.charAt(0).toUpperCase() + h.slice(1)}.</div></div>`).join("")}</div></div>
<div class="st">${Object.keys(cfg.matrix.stages).map(st => `<div><h3><span>${st}</span><span><em style="color:${col(S.stages[st])}">${S.stages[st]}</em> ${chip(S.stages[st])}</span></h3><div class="bar"><i style="width:${Math.max(S.stages[st], 2)}%;background:${col(S.stages[st])}"></i></div>${cfg.matrix.stages[st].map(k => `<div class="dim"><span>${esc(cfg.matrix.dims[k].plain)}${out.confidence.unknown.length && isUnknownDim(k, out) ? " (not given)" : ""}</span><b style="color:${col(S.dims[k])}">${S.dims[k]}</b></div>`).join("")}</div>`).join("")}</div>
<div class="muted" style="margin-top:12px;line-height:1.55;max-width:165mm">Each score is a leak risk from 0 to 100: 0 means tight controls, 100 means critical. Overall leak risk <b>${S.score} of 100</b> (${S.band}). A control index, not a share of revenue lost.</div>
<div class="chain">${B.chain.map(c => `<div><i style="background:${col(c.score)}"></i>${c.name}<small style="color:${tone(c.score)[1]}">● ${tag(c.score)}</small><u>${c.amount != null ? f(c.amount) : "&nbsp;"}</u></div>`).join("")}</div>
<div class="lg"><span>Revenue Chain, each step labeled by leak risk:</span><span><i style="background:var(--g)"></i>OK</span><span><i style="background:var(--a)"></i>Watch</span><span><i style="background:var(--r)"></i>Act</span><span style="margin-left:auto">Amount: leakage or cost on that step</span></div>
<h3 style="margin-top:22px">Where you stand</h3><table><thead><tr><th>Measure</th><th class="n">You</th><th class="n">Industry</th><th class="n">Leading</th><th style="padding-left:14px">Gap</th></tr></thead><tbody>${B.benchmark.map(r => { const y = r.input === "leakRatePct" ? out.totals.leakRatePct : ((inp.dk || {})[r.input] ? null : inp[r.input]); const u = r.unit === "%" ? "%" : " " + r.unit.trim(); const hib = r.lead > r.avg; const gap = y == null ? '<span class="muted">Not given</span>' : (hib ? y >= r.lead : y <= r.lead) ? '<b style="color:var(--g)">✓ Leading</b>' : (hib ? y >= r.avg : y <= r.avg) ? '<b style="color:var(--a)">○ Near average</b>' : '<b style="color:var(--r)">▲ Behind average</b>'; return `<tr><td>${r.label}</td><td class="n"><b>${y == null ? "—" : r.input === "leakRatePct" && y > 25 ? "over 25%" : Math.round(y * 10) / 10 + u}</b></td><td class="n muted">${r.avg}${u}</td><td class="n muted">${r.lead}${u}</td><td style="padding-left:14px">${gap}</td></tr>`; }).join("")}</tbody></table>
<div class="muted" style="margin-top:4px;font-size:8.5pt">Source: ${esc(cfg.benchmarks.source)}.</div>${ft(2, 6)}</div>`);

  // 3 Findings or need-inputs
  if (B.findings) {
    pages.push(`<div class="pg"><div class="k">Three things to fix first${inp.role ? ", for a " + esc(inp.role) : ""}</div><h2 style="font-size:16pt">Each one in your numbers, and on the KEBS.AI screen where it would show.</h2>
${B.findings.map((fd, i) => `<div class="find"><div><h3>${i + 1}. ${esc(GAP[fd.key].charAt(0).toUpperCase() + GAP[fd.key].slice(1))}</h3><div class="yours">${esc(fd.yours)}${fd.amount ? ` That's about <b>${fd.amount}</b> a year${fd.amountNote ? " " + fd.amountNote : ""}.` : ""}</div><div class="bm">${esc(fd.benchmark)}</div><div class="lbl">What good looks like</div>${esc(fd.good)}<div class="lbl">How KEBS.AI does it</div>${fd.kebs.map(esc).join("; ")}.</div>
<div class="shot"><div class="k" style="color:var(--muted)">KEBS.AI screen · sample data${!!SHOTS[fd.shot.asset] ? "" : " · placeholder"}</div><div class="t">${esc(fd.shot.screen)}: ${esc(fd.shot.caption)}</div>${!!SHOTS[fd.shot.asset] ? `<img src="${SHOTS[fd.shot.asset]}">` : `<div class="m"><i style="width:60%"></i><i style="width:85%"></i><i style="width:70%"></i><i style="width:90%"></i></div>`}<div class="ann">${esc(fd.shot.annotation)}</div></div></div>`).join("")}${ft(3, 6)}</div>`);
  } else {
    pages.push(`<div class="pg"><div class="k">What is needed to go further</div><h2>Three numbers would turn this into a rupee figure.</h2><p class="lead">Most inputs were skipped, so your controls are scored at the midpoint and the money is left out rather than guessed.</p>
<table style="margin-top:14px"><tbody>${B.need_inputs.labels.map((l, i) => `<tr><td><b>${i + 1}.</b></td><td>${esc(l)}</td><td class="muted">unlocks ${["uncaptured effort", "capacity opportunity", "cash locked in receivables"][i]}</td></tr>`).join("")}</tbody></table>
<div class="box" style="margin-top:20px">Bring these three numbers to the review. The full assessment runs in the first ten minutes.</div>${ft(3, 6)}</div>`);
  }

  // 4 What-if + bridge + not estimated
  const sim = RLA.simulate(inp, cfg, { tc: Math.max((inp.dk || {}).tc ? 80 : inp.tc, 95), dso: Math.min((inp.dk || {}).dso ? cfg.constants.dso_bench + 15 : inp.dso, 45) });
  const rec = Math.max(0, sim.tc.before - sim.tc.after), rel = Math.max(0, sim.dso.before - sim.dso.after);
  const bridge = B.bridge ? (() => { const L = B.bridge.lines, R = inp.R, bar = (w, c, ml) => `<div style="height:12px;background:${c};width:${Math.max(w, 1.2)}%;border-radius:2px;${ml != null ? "margin-left:" + Math.min(ml, 98.8) + "%" : ""}"></div>`; let cum = 100; const rows = [["Services revenue", bar(100, "var(--navy)"), f(R)]]; for (const [k, lab] of [["capture", "− Hours never captured"], ["unbilled", "− Work never invoiced"], ["writeoffs", "− Written off"]]) { if (L[k].status !== "computed") continue; const w = L[k].value / R * 100; cum -= w; rows.push([lab, bar(Math.max(w, .4), "var(--r)", cum), "−" + f(L[k].value)]); } rows.push(["<b>Billed and kept</b>", bar(cum, "var(--navy)"), "<b>" + f(R - B.bridge.T1) + "</b>"]); if (L.locked.status === "computed") rows.push(["of which still unpaid past 44 days", bar(L.locked.value / R * 100, "var(--a)"), f(L.locked.value)]); return `<h3 style="margin-top:26px">How ${f(R)} becomes ${f(R - B.bridge.T1)}</h3><div class="muted">Where earned revenue narrows on its way to the bank. Illustrative, not a reconciliation.</div><table style="margin-top:8px"><tbody>${rows.map(r => `<tr><td style="width:34%">${r[0]}</td><td>${r[1]}</td><td class="n" style="width:14%">${r[2]}</td></tr>`).join("")}</tbody></table>`; })() : "";
  pages.push(`<div class="pg"><div class="k">What if you fixed two things</div><h2>Timesheets to ${sim.tc.to}% and DSO to ${sim.dso.to} days: ${f(rec)} recovered a year and ${f(rel)} released once.</h2><p class="lead">Recovered revenue and released cash are different things. They're shown side by side and never added.</p>
<table style="margin-top:14px"><tbody><tr><td style="width:36%"><b>Timesheets on time</b><br><span class="muted">${Math.round(sim.tc.from * 10) / 10}% → ${sim.tc.to}%${(inp.dk || {}).tc ? " (you didn't give this; starting at 80%)" : ""}</span></td><td class="n">${f(sim.tc.before)} → ${f(sim.tc.after)}<br><b style="color:var(--g)">${f(rec)} recovered / yr</b></td></tr>
<tr><td><b>Days to get paid</b><br><span class="muted">${Math.round(sim.dso.from * 10) / 10} → ${sim.dso.to} days${(inp.dk || {}).dso ? " (you didn't give this; starting at the industry average + 15)" : ""}</span></td><td class="n">${f(sim.dso.before)} → ${f(sim.dso.after)} locked<br><b style="color:var(--g)">${f(rel)} released, once</b></td></tr></tbody></table>
${bridge}
<div class="box" style="margin-top:22px"><b>Not estimated, and why.</b> ${B.not_estimated.map(n => `${esc(LINE_NAME[n.line] || n.line.replace(/_/g, " "))} needs your ${esc(n.needs)}`).join("; ")}. ${B.opportunity ? `Capacity opportunity (${f(B.opportunity.value)}) is shown apart because it only becomes revenue if there is demand.` : ""} Run the assessment again with the same answers and the numbers are identical.</div>
<div class="ft"><span>KEBS.AI · ${company} · Estimates from your own answers, not an audit. · v${out.versions.calc}/${out.versions.matrix}</span><span>4 / 6</span></div></div>`);

  // 5 First 30 days + note + CTA
  const d30 = B.d30 || [], agenda = (B.findings || []).map(fd => cfg.matrix.dims[fd.key].short).join(" → ");
  pages.push(`<div class="pg"><div class="k">Your first 30 days on KEBS.AI</div><h2>${d30.length ? "Three things you'd see in the first month, each tied to a finding." : "What the first month looks like once your numbers are in."}</h2>
<div class="st" style="margin-top:18px">${(d30.length ? d30 : ["Every hour captured, daily", "Bench visible, matched to demand", "Every overdue invoice has an owner"]).map((t, i) => `<div><div class="k">Week ${i + 1}–${i + 2}</div><h3 style="margin-top:4px">${esc(t)}</h3></div>`).join("")}</div>
<div class="muted" style="margin-top:8px">Everything else comes after, once these three are running.</div>
<div style="margin-top:14mm;max-width:150mm;font-size:11pt;line-height:1.6"><div class="k">Why this assessment exists</div><p style="margin-top:8px">Most leakage isn't a people problem. It's nine disconnected steps between a lead and a collected invoice, and each hand-off drops something.${B.findings ? ` If we looked at your numbers first, we'd start with ${esc(cfg.matrix.dims[B.findings[0].key].short)}.` : ""} That's exactly what the 30-minute review covers. We open with your numbers, in order. You never explain them twice.</p><p style="margin-top:14px"><b>Prasanna</b><br><span class="muted">Product, KEBS.AI</span></p></div>
<div class="cta"><div><div class="k" style="color:#6FD1C3">Next step</div><div style="font-size:14pt;font-weight:700;margin-top:2px">Book a 30-minute leak review</div>${agenda ? `<div style="font-size:9pt;color:#C9D9DC;margin-top:2px">Agenda: ${esc(agenda)}</div>` : ""}</div><div class="btn">kebs.ai/demo${inp.assessment_id ? " · " + esc(inp.assessment_id) : ""}</div></div>
<div class="ft"><span>KEBS.AI · ${company} · ${esc(cfg.copy.footer)} · template ${TEMPLATE_VERSION}</span><span>5 / 6</span></div></div>`);

  // 6 Your answers
  const FD = window.__RLA_FIELD || {}, ST = window.__RLA_STEPS || [], dk = inp.dk || {};
  const showAns = k => { const d = FD[k] || {}; if (k === "cur") return esc(inp.currency || cur); if (dk[k]) return '<span class="muted" style="font-weight:500">I don\'t know</span>'; const v = inp[k]; if (v == null || v === "") return '<span class="muted" style="font-weight:500">Not given</span>'; if (d.type === "sel") { const o = (d.opt || []).find(x => String(x[0]) === String(v)); return esc(o ? o[1] : v); } if (d.money) return f(+v); const nv = Number(v); const sv = isFinite(nv) ? nv.toLocaleString("en-US", {maximumFractionDigits: 1}) : String(v); return esc(sv) + (d.unit ? (d.unit === "%" ? "%" : " " + d.unit) : ""); };
  pages.push(`<div class="pg"><div class="k">Your answers</div><h2>The 15 inputs behind every number in this report.</h2><p class="lead">Check them. If one is off, run the assessment again and the report updates with it.</p>
<table class="ans" style="margin-top:10px"><tbody>${ST.map(st => `<tr class="grp"><td colspan="2">${esc(st.t)}</td></tr>` + st.f.map(k => `<tr><td>${esc((FD[k] || {}).l || k)}</td><td class="n">${showAns(k)}</td></tr>`).join("")).join("")}</tbody></table>
<div class="box" style="margin-top:18px;font-size:9.5pt"><b>How the money is estimated.</b> Hours never captured = late timesheet share × ${cfg.constants.k_capture * 100}% × billable hours × rate. Work never invoiced = the larger of (billable work not invoiced × revenue) and (uninvoiced hours × rate × 12). Overrun cost applies to the Fixed Bid share only. Bench cost counts half of benched capacity. Carrying cost is ${Math.round(cfg.constants.coc * 100)}% a year on cash locked past the industry DSO of ${cfg.constants.dso_bench} days. Benchmarks: ${esc(cfg.benchmarks.source)}.</div>
<div class="ft"><span>KEBS.AI · ${company} · Estimates from your own answers, not an audit.</span><span>6 / 6</span></div></div>`);

  return {css, body: pages.join("\n")};
}
function isUnknownDim(k, out) { const m = { sales: ["Wv"], util: ["u", "b"], ts: ["tc"], deliv: ["ov"], rev: ["cd"], bill: ["bi"], coll: ["dso"], fc: ["fa"] }; return m[k].every(i => out.confidence.unknown.includes(i)); }


  return buildHtml;
})();
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const grp = (digits) => { const d = String(digits).replace(/^0+(?=\d)/, ''); const loc = (S.ans && S.ans.cur || DEF_CUR) === 'INR'; if (d.length <= 3) return d; if (!loc) return d.replace(/\B(?=(\d{3})+(?!\d))/g, ','); const last = d.slice(-3), rest = d.slice(0, -3); return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last; };
const fmtNum = v => { const [i, dec] = String(v).split('.'); return grp(i) + (dec != null ? '.' + dec : ''); };
const isNum = v => typeof v === 'number' && isFinite(v);

/* ---------- questions ---------- */
const STEPS = [
  {t:'Your organization', s:'Organization', d:'These answers drive every money figure, so they are required.', f:['cur','N','R','r','fb','C']},
  {t:'Resources and time', s:'Resources', d:'Capacity and effort capture.', f:['u','b','tc','uh']},
  {t:'Delivery', s:'Delivery', d:'Overrun and scope discipline.', f:['ov','ovp']},
  {t:'Finance', s:'Finance', d:'Billing, revenue recognition, cash and forecasting.', f:['bi','Wv','cd','dso','fa']}
];
const SYM = {INR:'₹', USD:'$', EUR:'€', GBP:'£'};
const pct = (l, h, extra = {}) => Object.assign({l, h, type:'num', unit:'%', min:0, max:100}, extra);
const FIELD = {
  cur:{l:'Currency', type:'sel', req:1, opt:[['INR','INR (₹)'],['USD','USD ($)'],['EUR','EUR (€)'],['GBP','GBP (£)']], h:'All money figures use this currency.'},
  N:{l:'Billable consultants', type:'num', req:1, min:1, max:1000000, ph:'Example: 120', unit:'people'},
  R:{l:'Annual services revenue', type:'num', req:1, money:1, min:1, ph:'Example: 500000000', h:'Total for the last 12 months.'},
  r:{l:'Average billable rate per hour', type:'num', req:1, money:1, min:1, ph:'Example: 2500'},
  fb:{l:'Fixed Bid share of revenue', type:'num', req:1, unit:'%', min:0, max:100, ph:'Example: 40', h:'Enter 0 if you have none.'},
  C:{l:'Average loaded monthly cost per billable employee', type:'num', req:1, money:1, min:1, ph:'Example: 120000', h:'Cost of one person for one month, not the company total.'},
  u:pct('Billable utilization', 'Billable hours ÷ available hours, last 12 months.', {min:1, ph:'Example: 65'}),
  b:pct('Workforce on bench', 'Billable-eligible people below 50% utilization.', {ph:'Example: 12'}),
  tc:{l:'Timesheets submitted on time', type:'sel', opt:[['','Choose a range'],['99','98–100%'],['96','95–97.9%'],['92','90–94.9%'],['85','80–89.9%'],['70','Below 80%']]},
  uh:{l:'Billable hours per month worked but not invoiced', type:'num', unit:'hours', min:0, ph:'Example: 400', h:'Your best estimate across all projects.'},
  ov:pct('Projects exceeding budgeted effort', '', {ph:'Example: 30'}),
  ovp:pct('Average overrun on those projects', 'SPI 2026 average is 10.7%.', {ph:'Example: 12'}),
  bi:pct('Billable work invoiced', '', {ph:'Example: 96'}),
  Wv:{l:'Annual write-offs and credit notes', type:'num', money:1, min:0, ph:'Example: 4000000'},
  cd:{l:'Days after period end to close and recognize revenue', type:'num', unit:'days', min:0, max:90, ph:'Example: 12'},
  dso:{l:'Days sales outstanding', type:'num', unit:'days', min:0, max:365, ph:'Example: 65', h:'Average days from invoice to payment.'},
  fa:pct('Revenue forecast accuracy', 'Forecast ÷ actual, typical quarter.', {ph:'Example: 80'})
};
window.__RLA_FIELD = FIELD; window.__RLA_STEPS = STEPS;
const NONREQ = Object.keys(FIELD).filter(k => !FIELD[k].req);
// Personal and temporary (disposable) email domains. Big providers match any country domain; the list also matches subdomains.
const FREE = /@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|aol|proton|protonmail|rediffmail|yandex)\./i;
const FREE_DOMAINS = new Set('126.com 163.com abv.bg aliyun.com arcor.de att.net bellsouth.net bigpond.com bk.ru btinternet.com charter.net comcast.net cox.net daum.net earthlink.net email.com excite.com fastmail.com fastmail.fm free.fr freenet.de gmx.at gmx.ch gmx.com gmx.de gmx.net hanmail.net hey.com inbox.com inbox.ru interia.pl juno.com laposte.net libero.it list.ru lycos.com mac.com mail.com mail.ru mailfence.com me.com naver.com ntlworld.com o2.pl onet.pl optonline.net optusnet.com.au orange.fr pm.me posteo.de posteo.net qq.com rambler.ru rocketmail.com rogers.com runbox.com sbcglobal.net seznam.cz sfr.fr shaw.ca sina.cn sina.com sky.com sohu.com startmail.com sympatico.ca t-online.de talktalk.net tiscali.it tuta.com tuta.io tutamail.com tutanota.com tutanota.de ukr.net usa.com verizon.net virgilio.it virginmedia.com wanadoo.fr web.de wp.pl xtra.co.nz ya.ru yeah.net zoho.com zohomail.com zohomail.in 10minemail.com 10minutemail.co.uk 10minutemail.com 10minutemail.net 1secmail.com 1secmail.net 1secmail.org 20minutemail.com 33mail.com anonbox.net armyspy.com binkmail.com bobmail.info burnermail.io byom.de chammy.info correotemporal.org crazymailing.com cuvox.de dayrep.com devnullmail.com discard.email discardmail.com dispostable.com dropmail.me einmalmail.de einrot.com email-fake.com emailfake.com emailondeck.com emailtemp.org emailtemporanea.net emltmp.com esiix.com eyepaste.com fakeinbox.com fakemail.net fakemailgen.com fakemailgenerator.com filzmail.com fleckens.hu generator.email getnada.com grr.la guerrillamail.biz guerrillamail.com guerrillamail.de guerrillamail.info guerrillamail.net guerrillamail.org guerrillamail.ws guerrillamailblock.com gustr.com harakirimail.com inboxkitten.com incognitomail.com instantemailaddress.com jetable.org jourrapide.com letthemeatspam.com linshiyouxiang.net mail.gw mail.tm mail7.io mailcatch.com maildrop.cc mailexpire.com mailforspam.com mailhazard.com mailin8r.com mailinator.com mailinator.net mailinator.org mailinator.us mailinator2.com mailmetrash.com mailnesia.com mailnull.com mailpoof.com mailslite.com mailtemp.net mintemail.com moakt.com mohmal.com mt2015.com muellmail.com mvrht.com mytemp.email nada.email notmailinator.com owlymail.com pokemail.net reallymymail.com rhyta.com safetymail.info sharklasers.com sogetthis.com spam4.me spamavert.com spambox.us spamdecoy.net spamex.com spamfree24.org spamgourmet.com spamherelots.com superrito.com teleworm.us temp-mail.io temp-mail.org temp-mail.ru tempail.com tempemail.net tempinbox.com tempmail.com tempmail.dev tempmail.net tempmail.plus tempmail.us.com tempmailaddress.com tempmailo.com tempomail.fr temporarymail.com tempr.email thisisnotmyrealemail.com throwawaymail.com tmail.ws tmpmail.net tmpmail.org tradermail.info trashmail.com trashmail.de trashmail.io trashmail.me trashmail.net veryrealemail.com wegwerfmail.de wegwerfmail.net wwjmp.com xojxe.com yoggm.com yopmail.com yopmail.fr yopmail.net zippymail.info'.split(' '));
const isFree = m => { if (FREE.test(m)) return true; const parts = String(m).split('@').pop().toLowerCase().trim().split('.'); for (let i = 0; i < parts.length - 1; i++) if (FREE_DOMAINS.has(parts.slice(i).join('.'))) return true; return false; };
const H = CFG.constants.H;

const DEF_CUR = (() => { try { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '', l = navigator.language || ''; if (/Kolkata|Calcutta/.test(tz) || /-IN$/i.test(l)) return 'INR'; if (/-GB$/i.test(l) || tz === 'Europe/London') return 'GBP'; if (tz.indexOf('Europe/') === 0) return 'EUR'; } catch (e) {} return 'USD'; })();
const S = {step:0, max:0, ans:{cur:DEF_CUR}, dk:{}, touched:{}, view:'form', gated:false, role:'', contact:{}, override:false, sim:{}, mail:{state:'idle', to:'', editing:false}};
let OUT = null, BL = null;
const cur = () => S.ans.cur || DEF_CUR;
const money = v => RLA.fmt(v, cur());

/* ---------- validation ---------- */
function problem(k) {
  const f = FIELD[k], v = S.ans[k];
  if (f.type === 'sel') return '';
  if (v == null) return f.req ? 'Enter a value.' : '';
  if (!isNum(v)) return 'Enter a number.';
  if (f.min != null && v < f.min) return f.max != null ? `Enter a number from ${f.min} to ${f.max}.` : `Enter a number of ${f.min} or more.`;
  if (f.max != null && v > f.max) return `Enter a number from ${f.min} to ${f.max}.`;
  return '';
}
function softWarn() {
  const a = S.ans;
  if (isNum(a.N) && isNum(a.r) && isNum(a.R) && a.R < a.N * a.r * H * 0.3) return 'This implies utilization below 30%. Check revenue, rate, or consultants.';
  return '';
}
function msgHtml(k) {
  const f = FIELD[k], v = S.ans[k], show = S.touched[k] && !S.dk[k], e = show ? problem(k) : '';
  let h = '';
  if (e) h += `<span class="er" id="e-${k}">${esc(e)}</span>`;
  else if (f.money && isNum(v) && v >= (cur() === 'INR' ? 1e5 : 1e4)) h += `<span class="pv">= ${esc(money(v))}</span>`;
  if (k === 'R') { const w = softWarn(); if (w) h += `<span class="wn">${esc(w)}</span>`; }
  if (k === 'C') { const a = S.ans; if (isNum(a.C) && isNum(a.N) && isNum(a.R) && a.C * a.N * 12 > a.R) h += `<span class="wn">This implies yearly staff cost above your revenue. Enter the cost of one person for one month.</span>`; }
  return h;
}

/* ---------- form ---------- */
function hintHtml(k) { const m = msgHtml(k); return m || esc(FIELD[k].h || ''); }
function fieldHtml(k) {
  const f = FIELD[k], id = 'i-' + k, v = S.ans[k], off = !!S.dk[k];
  let ctl, cls = 'iw';
  if (f.type === 'sel') {
    const val = k === 'cur' ? S.ans.cur : (v == null ? '' : String(v));
    ctl = `<select id="${id}" data-k="${k}" ${off ? 'disabled' : ''}>${f.opt.map(([a, b]) => `<option value="${a}" ${String(val) === a ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select>`;
  } else {
    if (f.money) cls += ' pre';
    const sw = f.unit ? `style="--sw:${Math.max(40, f.unit.length * 8 + 26)}px"` : '';
    ctl = `${f.money ? `<span class="u l" aria-hidden="true">${esc(SYM[cur()] || '')}</span>` : ''}<input id="${id}" data-k="${k}" type="text" inputmode="decimal" autocomplete="off" ${sw} placeholder="${esc(f.money && f.ph ? f.ph.replace(/\d[\d,.]*/, m => fmtNum(m.replace(/,/g, ''))) : (f.ph || ''))}" value="${isNum(v) ? (f.money ? fmtNum(v) : v) : ''}" ${off ? 'disabled' : ''} aria-describedby="m-${k}">${f.unit ? `<span class="u" aria-hidden="true">${esc(f.unit)}</span>` : ''}`;
  }
  const bad = S.touched[k] && !off && (problem(k) || (S.incons && S.incons.some(x => x.f.includes(k))));
  return `<div class="f${off ? ' off' : ''}${bad ? ' bad' : ''}" data-f="${k}">
    <label class="lb" for="${id}">${esc(f.l)}${f.req ? '<span class="rq" aria-hidden="true">*</span>' : ' <span class="opt">(optional)</span>'}</label>
    <div class="${cls}">${ctl}</div>
    <div class="h" id="m-${k}" aria-live="polite">${hintHtml(k)}</div>
    ${f.req ? '<div></div>' : `<label class="dk"><input type="checkbox" data-dk="${k}" ${off ? 'checked' : ''}> I don't know</label>`}
  </div>`;
}
function sideHtml() {
  if (S.view === 'results' && OUT) {
    const T = OUT.totals, c = OUT.confidence.level;
    const range = c === 'low' && T.exposureRange;
    const big = T.T1 == null ? '<div class="big sm">Not estimated</div>' : range ? `<div class="big sm">${esc(money(T.exposureRange[0]))} to ${esc(money(T.exposureRange[1]))}</div>` : `<div class="big">${esc(money(T.exposure))}</div>`;
    const sub = T.T1 == null ? 'Add your billing, write-off or timesheet answers to see a money figure.' : 'Estimated annual exposure' + (range ? '. Confidence is low, so a range is shown.' : c === 'medium' ? ', based on partial inputs.' : '.');
    return `<p class="k">Your results</p>${big}<p class="cap" style="margin-top:6px">${esc(sub)}</p>${numbersHtml()}${T.T1 != null ? '<p class="cap" style="margin-top:10px">Exposure adds revenue lost, cost absorbed and carrying cost on cash. Cash locked and capacity opportunity are not in it.</p>' : ''}${confHtml()}
      <p class="note">Overall leak risk <b>${OUT.score.total}</b> of 100 (${esc(OUT.score.band.toLowerCase())}).</p>`;
  }
  const done = STEPS.filter((_, i) => i < S.step).length;
  return `<p class="k">Your results</p><h2 style="font-size:20px;margin-top:4px">Complete all ${STEPS.length} steps to see your results</h2>
    <p class="cap" style="margin-top:6px">${done} of ${STEPS.length} steps complete. Skip any question with “I don't know”. That line is left out, not guessed.</p>
    <ul class="sl">${STEPS.map((s, i) => `<li class="${i === S.step ? 'now' : i < S.step ? 'did' : ''}">${esc(s.s)}<span>${i === S.step ? 'Now' : i < S.step ? 'Done' : 'To do'}</span></li>`).join('')}</ul>`;
}
function renderSide() {}
function renderForm(focus) {
  const st = STEPS[S.step], n = STEPS.length;
  $('#form').innerHTML = `
    <div class="stp-top"><span class="stp-n">Step ${S.step + 1} of ${n}</span><span class="stp-t">${esc(st.t)}</span></div>
    <div class="pbar" aria-hidden="true"><i style="width:${(S.step + 1) / n * 100}%"></i></div>
    <ol class="tabs" aria-label="Steps">${STEPS.map((s, i) => `<li><button type="button" class="tb${i < S.step ? ' done' : ''}" data-i="${i}" ${i === S.step ? 'aria-current="step"' : ''} ${i > S.max ? 'disabled' : ''}><span class="tn" aria-hidden="true">${i + 1}</span>${esc(s.s)}</button></li>`).join('')}</ol>
    ${S.incons && S.incons.length ? `<div class="er" role="alert" style="margin-top:16px"><b>These answers don't add up.</b><ul style="margin:6px 0 0 18px;padding:0">${S.incons.map(x => `<li>${esc(x.m)}</li>`).join('')}</ul></div>` : ''}
    <p class="legend">${S.step === 0 ? '<span class="rq" style="margin:0">*</span> Required. Approximate numbers are fine.' : 'Not sure? Select “I don\'t know” or leave the field empty. That line is left out, not guessed.'}</p>
    <div class="sh"><h2 id="stepH" tabindex="-1">${esc(st.t)}</h2><p>${esc(st.d)}</p></div>
    <div class="flds">${st.f.map(fieldHtml).join('')}</div>
    <div class="wz"><button type="button" class="btn s" id="bk" ${S.step ? '' : 'hidden'}>Back</button><button type="button" class="btn p" id="nx">${S.step === n - 1 ? 'See my results' : 'Continue'}</button></div>`;
  renderSide();
  if (focus) { const h = $('#stepH'); h && h.focus({preventScroll:false}); }
}
function parseNum(s) { s = String(s).trim().replace(/,/g, ''); if (s === '') return undefined; return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN; }
function paintMsg(k) {
  const m = $('#m-' + k); if (m) m.innerHTML = hintHtml(k);
  const f = $(`[data-f="${k}"]`); if (!f) return; f.classList.toggle('bad', !!(S.touched[k] && !S.dk[k] && problem(k)));
}
$('#form').addEventListener('input', e => {
  const t = e.target, k = t.dataset.k; if (!k) return;
  const f = FIELD[k];
  if (f.type === 'sel') {
    if (k === 'cur') { S.ans.cur = t.value; renderForm(); const el = $('#i-cur'); el && el.focus(); return; }
    if (t.value === '') delete S.ans[k]; else S.ans[k] = parseFloat(t.value);
  } else {
    if (f.money) {
      const raw = t.value, pos = t.selectionStart == null ? raw.length : t.selectionStart, before = raw.slice(0, pos).replace(/[^\d.]/g, '').length;
      let clean = raw.replace(/[^\d.]/g, ''); const dot = clean.indexOf('.'); if (dot >= 0) clean = clean.slice(0, dot + 1) + clean.slice(dot + 1).replace(/\./g, '').slice(0, 2);
      const out = clean === '' ? '' : fmtNum(clean);
      if (out !== raw) { t.value = out; let seen = 0, np = 0; while (np < out.length && seen < before) { if (/[\d.]/.test(out[np])) seen++; np++; } try { t.setSelectionRange(np, np); } catch (err) {} }
    }
    const v = parseNum(t.value); if (v === undefined) delete S.ans[k]; else S.ans[k] = v;
  }
  if (S.ans[k] != null && S.dk[k]) { delete S.dk[k]; }
  if (S.incons && S.incons.some(x => x.f.includes(k))) { S.incons = null; $$('.f.bad').forEach(el => el.classList.remove('bad')); const al = $('#form .er[role=alert]'); al && al.remove(); }
  paintMsg(k); if (k === 'N' || k === 'r' || k === 'R') paintMsg('R'); if (k === 'N' || k === 'R' || k === 'C') paintMsg('C');
});
$('#form').addEventListener('focusout', e => { const k = e.target.dataset && e.target.dataset.k; if (k && FIELD[k] && FIELD[k].type !== 'sel') { S.touched[k] = true; paintMsg(k); } });
$('#form').addEventListener('change', e => {
  const k = e.target.dataset.dk; if (!k) return;
  if (e.target.checked) S.dk[k] = true; else delete S.dk[k];
  const f = $(`[data-f="${k}"]`); f.classList.toggle('off', !!S.dk[k]);
  $$('input[data-k],select[data-k]', f).forEach(x => x.disabled = !!S.dk[k]);
  paintMsg(k);
});
function leaveStep() {
  const ks = STEPS[S.step].f; let first = null;
  ks.forEach(k => { const f = FIELD[k]; if (f.req || !S.dk[k]) { S.touched[k] = true; } if (!first && (f.req || !S.dk[k]) && problem(k)) first = k; });
  if (first) { renderForm(); const el = $('#i-' + first); el && el.focus(); toast('Check the highlighted field.'); return false; }
  ks.forEach(k => { if (!FIELD[k].req && S.ans[k] == null) S.dk[k] = true; });
  const seen = STEPS.slice(0, S.step + 1).flatMap(st => st.f), bad = inconsistencies().filter(x => x.f.every(k => seen.includes(k)));
  if (bad.length) { S.incons = bad; bad.forEach(x => x.f.forEach(k => { S.touched[k] = true; })); renderForm(); const el = $('#i-' + bad[0].f[0]); el && el.focus(); toast('These answers don\'t add up. Check the highlighted fields.'); return false; }
  return true;
}
$('#form').addEventListener('click', e => {
  const tb = e.target.closest('.tb');
  if (tb && !tb.disabled) { const i = +tb.dataset.i; if (i > S.step && !leaveStep()) return; S.step = i; renderForm(true); return; }
  if (e.target.closest('#bk')) { S.step = Math.max(0, S.step - 1); renderForm(true); return; }
  if (e.target.closest('#nx')) {
    if (!leaveStep()) return;
    if (S.step < STEPS.length - 1) { S.step++; S.max = Math.max(S.max, S.step); renderForm(true); window.scrollTo({top: $('#tray').getBoundingClientRect().top + window.scrollY - 90, behavior:'smooth'}); }
    else compute();
  }
});

/* ---------- engine run ---------- */
function inputs(role) {
  const a = S.ans, o = {currency:cur(), N:a.N, R:a.R, r:a.r, fb:a.fb, C:a.C, dk:Object.assign({}, S.dk), role:role == null ? S.role : role};
  NONREQ.forEach(k => { if (k !== 'cur') o[k] = a[k]; });
  return o;
}
function inconsistencies() {
  const a = S.ans, g = k => (S.dk[k] || !isNum(a[k])) ? null : a[k], out = [];
  const R0 = a.R, N0 = a.N, r0 = a.r, C0 = a.C;
  if (isNum(R0) && isNum(N0) && isNum(r0) && R0 < N0 * r0 * H * 0.3) out.push({f:['R','N','r'], m:'Revenue, consultants, and rate imply utilization below 30%. Check revenue, rate, or the number of consultants.'});
  if (isNum(R0) && isNum(N0) && isNum(C0) && C0 * N0 * 12 > R0) out.push({f:['C','R'], m:'Monthly cost per person, times your people, times 12 is more than revenue. Enter the cost of one person for one month.'});
  if (g('Wv') != null && isNum(R0) && g('Wv') > R0 * 0.25) out.push({f:['Wv','R'], m:'Write-offs are more than a quarter of revenue. Check revenue or write-offs.'});
  if (g('uh') != null && isNum(R0) && isNum(r0) && g('uh') * 12 * r0 > R0 * 0.5) out.push({f:['uh','R'], m:'Unbilled hours, at your rate, are worth more than half of revenue. Check unbilled hours per month (all projects, one month).'});
  return out;
}
function compute() {
  const bad = inconsistencies();
  if (bad.length) {
    S.incons = bad; bad.forEach(x => x.f.forEach(k => { S.touched[k] = true; }));
    const first = bad[0].f[0]; S.step = STEPS.findIndex(st => st.f.includes(first)); renderForm(true);
    const el = $('#i-' + first); el && el.focus(); toast('These answers don\'t add up. Check the highlighted fields.'); return;
  }
  S.incons = null;
  OUT = RLA.run(inputs(), CFG); BL = RLA.render(OUT, CFG);
  S.view = 'results'; S.sim = {};
  $('#form').hidden = true; $('#hero').hidden = true; $('#results').hidden = false;
  renderResults(); const h = $('#verdictH'); h && h.focus({preventScroll:true}); window.scrollTo({top:0, behavior:'smooth'});
}

/* ---------- results ---------- */
const col = s => s <= 25 ? 'var(--g)' : s <= 50 ? 'var(--a)' : 'var(--r)';
const tag = s => s <= 25 ? 'OK' : s <= 50 ? 'Watch' : 'Act';
const GAP = window.__RLA_GAP;
const TONE = s => s <= 25 ? ['#E3F4E9','#17663A'] : s <= 50 ? ['#FBECD9','#8A4A0C'] : ['#FDEAEA','#B3242C'];
const INKEBS = {u:'RMG Workspace: bench and hard bookings', ovp:'Project Financials: budget versus actual', leakRatePct:'To Invoice: approved work queued at period close', dso:'Executive Workspace: receivables aging with owners'};
const D = k => CFG.matrix.dims[k];
const DIMKEYS = {sales:['Wv'], util:['u','b'], ts:['tc'], deliv:['ov'], rev:['cd'], bill:['bi'], coll:['dso'], fc:['fa']};
const unknownDim = k => DIMKEYS[k].every(i => OUT.confidence.unknown.includes(i));
const FRIENDLY = {unbilled:'Work never invoiced', writeoffs:'Write-offs', capture:'Hours never captured', overrun:'Absorbed overrun', bench:'Bench cost', locked:'Cash locked', carry:'Carrying cost on cash', opportunity:'Capacity opportunity', rev_exposure:'Revenue recognition exposure'};
const LABELS = {u:'Billable utilization', b:'Workforce on bench', tc:'Timesheets on time', uh:'Unbilled hours', ov:'Projects over budget', ovp:'Average overrun', bi:'Work invoiced', Wv:'Write-offs', cd:'Period close', dso:'Days sales outstanding', fa:'Forecast accuracy'};
function simState() {
  const sim = RLA.simulate(inputs(), CFG, {});
  if (S.sim.tc == null) S.sim.tc = Math.round(sim.tc.from);
  if (S.sim.dso == null) S.sim.dso = Math.round(sim.dso.from);
  return sim;
}
function numbersHtml() {
  const B = Object.fromEntries(BL.map(b => [b.key, b.data])), N = B.numbers, L = OUT.lines;
  const need = {T1:'your billing, write-off or timesheet answers', T2:'your overrun or bench answers', locked:CFG.matrix.needs.locked, opp:CFG.matrix.needs.opportunity};
  const cell = (v, l, k) => `<div class="tile"><b>${v == null ? '—' : esc(money(v))}</b><span>${l}</span>${v == null ? `<span class="need">needs ${esc(need[k])}</span>` : ''}</div>`;
  return `<div class="tiles">${cell(N.T1, 'Revenue lost each year', 'T1')}${cell(N.T2, 'Cost you absorb each year', 'T2')}${cell(N.locked, 'Cash locked in receivables', 'locked')}${cell(N.opportunity, 'Capacity you could sell, if demand exists', 'opp')}</div>`;
}
function exposureHtml() {
  const T = OUT.totals, c = OUT.confidence.level; if (T.T1 == null) return '';
  const tail = ' Revenue lost, cost absorbed and carrying cost on cash, added together. Cash locked and capacity opportunity are not in it.';
  if (c === 'low' && T.exposureRange) return `<p class="note"><b>Estimated annual exposure: ${esc(money(T.exposureRange[0]))} to ${esc(money(T.exposureRange[1]))}.</b> Confidence is low, so a range is shown.${tail}</p>`;
  return `<p class="note"><b>Estimated annual exposure: ${esc(money(T.exposure))}</b>${c === 'medium' ? ' (based on partial inputs).' : '.'}${tail}</p>`;
}
function confHtml() {
  const c = OUT.confidence, n = 15 - c.unknown.length;
  const line = c.inconsistent ? 'Some answers do not add up, so treat these figures as rough.' : c.unknown.length ? CFG.copy.conf_partial.replace('{n}', n) : CFG.copy.conf_full;
  const lvl = {high:'High', medium:'Medium', low:'Low'}[c.level];
  return `<p class="note"><span class="pill ${c.level}">Confidence: ${lvl}</span>${esc(line)}${c.unknown.length ? ` Skipped: ${esc(c.unknown.map(k => LABELS[k]).join(', '))}.` : ''}</p>`;
}
function stagesHtml() {
  const st = OUT.score.stages, dims = OUT.score.dims;
  const worst = Object.entries(st).sort((a, b) => b[1] - a[1])[0], best = Object.entries(st).sort((a, b) => a[1] - b[1])[0];
  const tie = worst[1] === best[1];
  const head = tie ? 'Every stage scored the same. More of your numbers are needed to tell them apart.' : `${worst[0]} is where it leaks. ${best[0]} is holding up best.`;
  const cards = Object.keys(CFG.matrix.stages).map(name => {
    const ks = CFG.matrix.stages[name], s = st[name], w = ks.slice().sort((a, b) => dims[b] - dims[a])[0];
    return `<div class="stg"><h3>${esc(name)} <span><b style="color:${col(s)}">${s}</b><span class="tg" style="color:${col(s)}">${tag(s)}</span></span></h3>
      <div class="sbar" role="img" aria-label="${esc(name)} score ${s} of 100"><i style="width:${s}%;background:${col(s)}"></i></div>
      <div class="ln">Weakest control: ${esc(GAP[w])}.</div>
      <details><summary>Show the controls</summary><table><tbody>${ks.map(k => `<tr><td>${unknownDim(k) ? '<span class="dot" title="Not given"></span>' : ''}${esc(D(k).plain)}</td><td class="n"><b>${dims[k]}</b>${unknownDim(k) ? '<br><span class="cap">not given</span>' : ''}</td></tr>`).join('')}</tbody></table></details></div>`;
  }).join('');
  const B = Object.fromEntries(BL.map(b => [b.key, b.data]));
  const minAmt = Math.max(100, (OUT.totals.exposure || 0) * 0.01);
  const chain = B.chain.map(c => { const un = unknownDim(c.dim), t = un ? ['#EEF4F4','#4D6266'] : TONE(c.score); return `<div style="background:${t[0]};color:${t[1]};box-shadow:inset 0 0 0 1px ${t[1]}22">${esc(c.name)}<small>${un ? '—' : tag(c.score)}${c.amount != null && c.amount >= minAmt ? ` · ${esc(money(c.amount))}` : ''}</small></div>`; }).join('');
  return `<div class="rsec"><h2>Your business in three stages</h2>
    <p class="cap" style="margin-top:4px">${esc(head)} Each score is a leak risk from 0 to 100: 0 means your controls stop leakage, 100 means they don't. OK is 25 or less, Watch is up to 50, Act is above 50.</p>
    <div class="stages">${cards}</div>
    <div class="cstrip" role="group" aria-label="Revenue Chain, labeled by leak risk">${chain}</div>
    <p class="note">Your Revenue Chain, each step labeled by leak risk. A dash means the input was not given. Amounts below 1% of exposure are not shown.</p>
    <p class="note">Overall leak risk <b>${OUT.score.total}</b> of 100 (${esc(OUT.score.band.toLowerCase())}). This is a score of how well your controls work, not a share of revenue lost.</p></div>`;
}
function benchHtml() {
  const rows = CFG.matrix.benchmark_rows.map(r => {
    const known = r.input === 'leakRatePct' ? OUT.totals.leakRatePct != null : !(S.dk[r.input] || !isNum(S.ans[r.input]));
    const y = r.input === 'leakRatePct' ? OUT.totals.leakRatePct : S.ans[r.input];
    let st = '<span class="cap">—</span>';
    if (known) { const lead = r.hib ? y >= r.lead : y <= r.lead, avg = r.hib ? y >= r.avg : y <= r.avg;
      st = lead ? '<b style="color:var(--g)">✓ Leading</b>' : avg ? '<b style="color:var(--a)">○ Near average</b>' : '<b style="color:var(--r)">▲ Behind average</b>'; }
    const shown = r.input === 'leakRatePct' && known && y > 25 ? 'over 25%' : known ? Math.round(y * 10) / 10 + r.unit : 'not given';
    return `<tr><td>${esc(r.label)}</td><td class="n"><b>${esc(shown)}</b></td><td class="n">${r.avg}${esc(r.unit)}</td><td class="n">${r.lead}${esc(r.unit)}</td><td>${st}</td><td class="cap">${esc(INKEBS[r.input] || '')}</td></tr>`;
  }).join('');
  return `<div class="rsec"><h2>Where you stand</h2><div style="overflow-x:auto"><table style="min-width:640px"><thead><tr><th>Measure</th><th class="n">You</th><th class="n">Industry</th><th class="n">Leading</th><th>Gap</th><th>In KEBS.AI</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="note">Source: ${esc(CFG.benchmarks.source)}.</p></div>`;
}
function simHtml() {
  if (!BL.some(b => b.key === 'whatif')) return '';
  const sim = simState(), tcU = OUT.confidence.unknown.includes('tc'), dU = OUT.confidence.unknown.includes('dso');
  return `<div class="rsec"><h2>What if you fixed two things?</h2><p class="cap" style="margin-top:4px">Move the sliders. These two levers are where most firms start.</p>
    <div class="sim">
      ${Math.round(sim.tc.from) >= 98 ? '<div><b style="font-size:14px">Timesheets on time</b><div class="cap">Already at the leading level. No lever to move.</div></div>' : `<div><label for="s-tc">Timesheets on time <span id="s-tcv"></span></label><input type="range" id="s-tc" min="${Math.round(sim.tc.from)}" max="100" step="1" value="${Math.max(S.sim.tc, Math.round(sim.tc.from))}"><div class="out2" id="s-tco" aria-live="polite"></div>${tcU ? `<div class="cap">Not given; starting at ${Math.round(sim.tc.from)}%.</div>` : ''}</div>`}
      ${Math.round(sim.dso.from) <= CFG.benchmarks.dso.lead ? '<div><b style="font-size:14px">Days sales outstanding</b><div class="cap">Already better than the leading benchmark. No lever to move.</div></div>' : `<div><label for="s-dso">Days sales outstanding <span id="s-dsov"></span></label><input type="range" id="s-dso" min="${CFG.benchmarks.dso.lead}" max="${Math.round(sim.dso.from)}" step="1" value="${Math.min(S.sim.dso, Math.round(sim.dso.from))}"><div class="out2" id="s-dsoo" aria-live="polite"></div>${dU ? `<div class="cap">Not given; starting at ${Math.round(sim.dso.from)} days.</div>` : ''}</div>`}
    </div><p class="note">Recovered revenue and released cash are different things. They are never added together.</p></div>`;
}
function updateSim() {
  const tcEl = $('#s-tc'), dEl = $('#s-dso'); if (!tcEl && !dEl) return;
  const ch = {}; if (tcEl) ch.tc = +tcEl.value; if (dEl) ch.dso = +dEl.value;
  const sim = RLA.simulate(inputs(), CFG, ch);
  if (tcEl) { S.sim.tc = +tcEl.value; $('#s-tcv').textContent = tcEl.value + '%'; tcEl.setAttribute('aria-valuetext', tcEl.value + ' percent');
    const same = +tcEl.value === Math.round(sim.tc.from);
    $('#s-tco').innerHTML = same ? 'Move the slider to see what better capture is worth.' : `Uncaptured effort goes from ${esc(money(sim.tc.before))} to ${esc(money(sim.tc.after))}: <b>${esc(money(Math.abs(sim.tc.before - sim.tc.after)))} recovered</b> a year.`; }
  if (dEl) { S.sim.dso = +dEl.value; $('#s-dsov').textContent = dEl.value + ' days'; dEl.setAttribute('aria-valuetext', dEl.value + ' days');
    const same = +dEl.value === Math.round(sim.dso.from);
    $('#s-dsoo').innerHTML = same ? 'Move the slider to see what faster collection releases.' : `Cash locked goes from ${esc(money(sim.dso.before))} to ${esc(money(sim.dso.after))}: <b>${esc(money(Math.abs(sim.dso.before - sim.dso.after)))} released</b>, once.`; }
}
const ROLE_ORDER = ['CEO', 'CFO', 'COO', 'CRO / Sales Head', 'Delivery Head', 'RMG Head'];
/* Lead notification. Active only when the page sets <meta name="kebs-lead-endpoint" content="/api/rla-lead">. */
const LEAD_ENDPOINT = ((document.querySelector('meta[name="kebs-lead-endpoint"]') || {}).content || '').trim();
// Report by email: the page builds the PDF and posts it to this endpoint, which emails it to the visitor and a copy to the team.
const REPORT_ENDPOINT = ((document.querySelector('meta[name="kebs-report-endpoint"]') || {}).content || '').trim();
const MAIL_PREVIEW = !REPORT_ENDPOINT && !!(window.claude && window.claude.use); // inside the artifact viewer: show the flow, send nothing
const MAIL_MODE = true; // the full report is only sent by email; the page never shows it
function sendLead() {
  if (!LEAD_ENDPOINT || !OUT) return;
  const answers = {}; Object.keys(FIELD).forEach(k => { if (k === 'cur') return; if (S.dk[k]) answers[k] = 'unknown'; else if (isNum(S.ans[k])) answers[k] = S.ans[k]; });
  const T = OUT.totals, L = OUT.lines;
  const payload = { contact: S.contact, role: S.role, currency: cur(), page: location.href, answers, website: S.hp || '',
    results: { verdict: OUT.text.verdict, score: OUT.score.total, band: OUT.score.band, confidence: OUT.confidence.level,
      totals: { exposure: T.T1 != null ? T.exposure : null, T1: T.T1, T2: T.T2, locked: L.locked.value, opportunity: L.opportunity.value },
      findings: OUT.text.findings.map(f => f.title) } };
  try { fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => {}); } catch (e) {}
}
function topHtml() {
  const F = OUT.text.findings; if (!F.length || BL.some(b => b.key === 'need_inputs')) return '';
  const items = F.map((fd, i) => `<div class="stg"><h3 style="display:block"><span class="tn" style="margin-right:8px">${i + 1}</span>${esc(GAP[fd.key].charAt(0).toUpperCase() + GAP[fd.key].slice(1))}</h3>
    <div class="ln" style="margin-top:8px">${esc(fd.yours)}${fd.amount ? ` About <b style="color:var(--ink)">${esc(fd.amount)}</b> a year${fd.amountNote ? ' ' + esc(fd.amountNote) : ''}.` : ''}</div>
    <div class="ln" style="margin-top:8px"><b style="color:var(--pri-h)">In KEBS.AI:</b> ${esc(fd.kebs.slice(0, 2).join('. '))}.</div></div>`).join('');
  return `<div class="rsec"><h2>Where it shows up, and how KEBS.AI stops it</h2><p class="cap" style="margin-top:4px">Your three biggest gaps${S.role ? ', ordered for a ' + esc(S.role) : ''}. The full report shows each one on the KEBS.AI screen where it appears.</p><div class="stages">${items}</div></div>`;
}
function gateHtml() {
  return `<div class="gate" id="gate" role="region" aria-labeledby="gateH"><h2 id="gateH">${MAIL_MODE ? 'Get your full report by email' : 'See how KEBS.AI would handle this, in your numbers'}</h2>
    <p>${MAIL_MODE ? 'Your three findings, each shown on the KEBS.AI screen where it appears, and your first 30 days, in a PDF report ordered for your role and sent to your business email.' : 'Your three findings, each shown on the KEBS.AI screen where it appears, plus what your first 30 days would look like, ordered for your role.'}</p>
    <form id="gateF" novalidate><div class="gf">
      <div><label for="g-name">Full name <span class="rq" aria-hidden="true">*</span></label><input id="g-name" autocomplete="name" placeholder="Full name" required aria-required="true" aria-describedby="fe-name" value="${esc(S.contact.name || '')}"><div class="fe" id="fe-name" hidden></div></div>
      <div><label for="g-email">Business email <span class="rq" aria-hidden="true">*</span></label><input id="g-email" type="email" autocomplete="email" placeholder="you@company.com" required aria-required="true" aria-describedby="fe-email" value="${esc(S.contact.email || '')}"><div class="fe" id="fe-email" hidden></div></div>
      <div><label for="g-role">Your role (optional)</label><select id="g-role"><option value="">Your role</option>${ROLE_ORDER.filter(r => r in CFG.matrix.roles).concat(Object.keys(CFG.matrix.roles).filter(r => !ROLE_ORDER.includes(r))).map(r => `<option ${S.role === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select></div>
      <div><label for="g-co">Company (optional)</label><input id="g-co" autocomplete="organization" placeholder="Company" value="${esc(S.contact.company || '')}"></div>
    </div><div class="er" id="gerr" role="alert" hidden></div>
    <div class="row" style="margin-top:16px"><button class="btn p" type="submit" id="gateBtn">${MAIL_MODE ? 'Send the report' : 'Show the findings'}</button><span class="cap"><span class="rq" style="margin:0">*</span> Required. ${MAIL_MODE ? 'The report goes to this address, and your details go to the KEBS.AI team.' : LEAD_ENDPOINT ? 'Your details and results go to the KEBS.AI team to prepare your review.' : ''}</span></div><input type="text" name="website" id="g-web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"></form></div>`;
}
function fullHtml() {
  const F = OUT.text.findings, role = S.role;
  const zero = Object.keys(OUT.score.dims).filter(k => OUT.score.dims[k] === 0);
  const well = F.length < 3 && zero.length ? `<div class="well"><b>What is working.</b> ${esc(zero.map(k => D(k).plain.toLowerCase()).join('; '))}. These controls scored 0, so they are not listed as findings.</div>` : '';
  const finds = F.map((fd, i) => `<article class="fnd"><div><h3>${i + 1}. ${esc(fd.title)} — not yet</h3>
    <div class="yours">${esc(fd.yours)}${fd.amount ? ` That's about <b>${esc(fd.amount)}</b> a year${fd.amountNote ? ' ' + esc(fd.amountNote) : ''}.` : ''}</div>
    <div class="bmk">${esc(fd.benchmark)}</div><div class="eyebrow">What good looks like</div><p>${esc(fd.good)}</p><div class="eyebrow">How KEBS.AI does it</div><p>${esc(fd.kebs.join('. '))}.</p></div>
    <div class="sht"><div class="slbl">KEBS.AI screen${SHOTS[fd.shot.asset] ? '' : ' · placeholder for product screenshot'}</div><div class="ttl">${esc(fd.shot.screen)}: ${esc(fd.shot.caption)}</div>${SHOTS[fd.shot.asset] ? `<img src="${SHOTS[fd.shot.asset]}" alt="${esc(fd.shot.screen)}: ${esc(fd.shot.caption)}" style="width:100%;border-radius:6px;margin-top:8px">` : ''}<div class="mock" aria-hidden="true"${SHOTS[fd.shot.asset] ? ' hidden' : ''}><i style="width:60%"></i><i style="width:85%"></i><i style="width:70%"></i><i style="width:90%"></i><i style="width:50%"></i></div><div class="sann">${esc(fd.shot.annotation)}</div></div></article>`).join('');
  const d30 = F.map((fd, i) => `<div><b>Week ${i + 1}–${i + 2}</b>${esc(fd.d30)}</div>`).join('');
  return `<div id="full"><div class="sec"><h2 tabindex="-1" id="fullH">Three things to fix first${role ? ', for a ' + esc(role) : ''}</h2>${finds}${well}</div>
    <div class="rsec"><h2>Your first 30 days on KEBS.AI</h2><div class="d30">${d30}</div>
    <div class="sign"><b>Why this assessment exists</b><br>Most leakage isn't a people problem. It's nine disconnected steps between a lead and a collected invoice. In your numbers, the place to start is ${esc(F.length ? D(F[0].key).short : 'the inputs you skipped')}. That is what the 30-minute review covers.</div>
    <div class="row" style="margin-top:20px"><a class="btn p" href="/demo/">Book a 30-minute leak review</a><button class="btn s" type="button" id="copy">Copy summary</button></div><p class="cap" id="pdfMsg" role="status" aria-live="polite" style="margin-top:8px"></p></div></div>`;
}
function needHtml() {
  const B = Object.fromEntries(BL.map(b => [b.key, b.data]));
  if (B.need_inputs) return `<div class="rsec"><h2>Three numbers are needed to go further</h2><p class="cap" style="margin-top:4px">Most inputs were skipped, so each control is scored at the midpoint and the money is left out rather than guessed.</p><ol>${B.need_inputs.labels.map(l => `<li>${esc(l)}</li>`).join('')}</ol></div>`;
  return '';
}
function neHtml() {
  const items = OUT.notEstimated.map(n => `<li><b>${esc(FRIENDLY[n.line] || n.line)}</b> needs ${esc(n.needs)}.</li>`).join('');
  return `<div class="rsec"><h2>Not estimated</h2><ul class="ne">${items}</ul><p class="note">Revenue recognition exposure needs your mix of Fixed Bid and T&M contracts. That is the first thing to review in a demo.${OUT.lines.opportunity.status === 'computed' ? ' Capacity opportunity is shown apart. It only becomes revenue if there is demand.' : ''}</p></div>`;
}
function sentHtml() {
  const M = S.mail;
  const edit = M.editing ? `<form id="mailF" novalidate style="margin-top:14px;max-width:460px"><label for="m-email">Business email</label><input id="m-email" type="email" autocomplete="email" required aria-required="true" aria-describedby="fe-m" value="${esc(M.to)}"><div class="fe" id="fe-m" hidden></div>
      <div class="row" style="margin-top:12px"><button class="btn p" type="submit" id="mailBtn">Send again</button><button class="btn s" type="button" id="mailCancel">Cancel</button></div></form>`
    : `<p style="margin-top:10px;font-size:15px">Wrong address? <button type="button" id="mailEdit" style="all:unset;cursor:pointer;color:var(--link);font-weight:600;text-decoration:underline;text-underline-offset:3px">Edit it</button></p>`;
  return `<div class="gate" id="sent" role="region" aria-labeledby="sentH"><h2 id="sentH" tabindex="-1">Check your inbox</h2>
    <p role="status" aria-live="polite">Your full report is on its way to <b>${esc(M.to)}</b>. It can take a few minutes to arrive. If you cannot find it, check your spam folder.</p>
    ${MAIL_PREVIEW ? '<p class="cap" style="margin-top:6px">Preview: this page cannot send email. On the website, the report goes to this address.</p>' : ''}${edit}</div>`;
}
function renderResults() {
  const B = Object.fromEntries(BL.map(b => [b.key, b.data]));
  const lr = B.leakrate ? CFG.copy.leakrate.replace('{pct}', B.leakrate.pct > 25 ? 'over 25' : B.leakrate.pct).replace('{avg}', B.leakrate.avg).replace('{lead}', B.leakrate.lead) : '';
  const verdict = esc(OUT.text.verdict).replace(/(₹|\$|€|£)[\d.,]+ ?(Cr|L|M|K)?/, m => `<em>${m}</em>`);
  $('#results').innerHTML = `<div class="rsec first"><div class="row" style="justify-content:space-between"><span class="eyebrow">Your result</span><span class="row"><button class="btn s" type="button" id="edit">Edit answers</button><button class="btn s" type="button" id="restart">Start over</button></span></div>
    <h2 class="verdict" id="verdictH" tabindex="-1" style="margin-top:12px">${verdict}</h2>${lr ? `<p class="sub">${esc(lr)}</p>` : ''}${numbersHtml()}${exposureHtml()}${confHtml()}</div>
    ${S.gated ? `${stagesHtml()}${benchHtml()}${simHtml()}${needHtml()}${topHtml()}${fullHtml()}${neHtml()}` : `<div class="rla-lock"><div class="rla-blur" aria-hidden="true" inert>${stagesHtml()}${benchHtml()}${simHtml()}${needHtml()}${topHtml()}${neHtml()}</div><div class="rla-over">${S.mail.state === 'sent' ? sentHtml() : gateHtml()}</div></div>`}`; updateSim();
}

$('#results').addEventListener('input', e => { if (e.target.id === 's-tc' || e.target.id === 's-dso') updateSim(); });
$('#results').addEventListener('submit', e => {
  if (e.target.id !== 'gateF') return; e.preventDefault();
  const n = $('#g-name').value.trim(), m = $('#g-email').value.trim(), err = $('#gerr');
  const mailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m), free = isFree(m);
  const show = html => { err.innerHTML = html; err.hidden = false; };
  const fe = (id, msg) => { const el = $('#fe-' + id), inp = $('#g-' + id); el.textContent = msg; el.hidden = !msg; inp.setAttribute('aria-invalid', msg ? 'true' : 'false'); };
  err.hidden = true;
  fe('name', n ? '' : 'Enter your full name.'); fe('email', m ? (mailOk ? '' : 'Enter a valid email address, like you@company.com.') : 'Enter your business email address.');
  if (!n || !mailOk) { ($(!n ? '#g-name' : '#g-email')).focus(); return; }
  if (free) { fe('email', 'Use your business email, not a personal or temporary one.'); $('#g-email').focus(); return; }
  S.hp = ($('#g-web') || {}).value || '';
  S.contact = {name:n, email:m, company:$('#g-co').value.trim()}; S.role = $('#g-role').value;
  if (MAIL_MODE) { OUT = RLA.run(inputs(), CFG); BL = RLA.render(OUT, CFG); sendReport(m, $('#gateBtn'), msg => show(msg), msg => fe('email', msg)); return; }
  S.gated = true;
  OUT = RLA.run(inputs(), CFG); BL = RLA.render(OUT, CFG); renderResults(); sendLead();
  const h = $('#fullH'); h && (h.scrollIntoView({behavior:'smooth'}), h.focus({preventScroll:true}));
});
$('#results').addEventListener('submit', e => {
  if (e.target.id !== 'mailF') return; e.preventDefault();
  const m = $('#m-email').value.trim(), el = $('#fe-m');
  const say = msg => { el.textContent = msg; el.hidden = !msg; $('#m-email').setAttribute('aria-invalid', msg ? 'true' : 'false'); if (msg) $('#m-email').focus(); };
  if (!m) return say('Enter your business email address.');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) return say('Enter a valid email address, like you@company.com.');
  if (isFree(m)) return say('Use your business email, not a personal or temporary one.');
  say(''); const prev = S.mail.to; S.contact.email = m;
  sendReport(m, $('#mailBtn'), say, say, prev);
});
$('#results').addEventListener('click', e => {
  if (e.target.id === 'mailEdit') { S.mail.editing = true; renderResults(); const i = $('#m-email'); i && (i.focus(), i.select()); return; }
  if (e.target.id === 'mailCancel') { S.mail.editing = false; renderResults(); const b = $('#mailEdit'); b && b.focus(); return; }
  if (e.target.id === 'edit') { S.view = 'form'; $('#results').hidden = true; $('#form').hidden = false; $('#hero').hidden = false; S.step = STEPS.length - 1; renderForm(true); return; }
  if (e.target.id === 'restart') { if (confirm_()) reset(); return; }
  if (e.target.id === 'copy') copySummary();
});
const confirm_ = () => true;
function reset() {
  S.step = 0; S.max = 0; S.ans = {cur:DEF_CUR}; S.dk = {}; S.touched = {}; S.gated = false; S.role = ''; S.contact = {}; S.override = false; S.sim = {}; S.mail = {state:'idle', to:'', editing:false}; OUT = BL = null; S.view = 'form';
  $('#results').hidden = true; $('#results').innerHTML = ''; $('#form').hidden = false; $('#hero').hidden = false; renderForm(false); window.scrollTo({top:0});
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400); }
function copySummary() {
  const T = OUT.totals, L = OUT.lines;
  const s = [`KEBS.AI Revenue Leakage Assessment`, OUT.text.verdict, `Risk Score ${OUT.score.total}/100 (${OUT.score.band})`,
    T.T1 != null ? `Estimated annual exposure ${money(T.exposure)}` : '', `Revenue lost each year ${money(T.T1)} · Cost absorbed each year ${money(T.T2)} · Carrying cost on cash ${money(T.T3)} (cash locked ${money(L.locked.value)})`,
    OUT.text.findings.length ? `Top ${OUT.text.findings.length}: ${OUT.text.findings.map(f => f.title).join(', ')}` : '', `Benchmark: ${CFG.benchmarks.source}`, `Estimates from your own answers, not an audit.`].filter(Boolean).join('\n');
  const done = () => toast('Summary copied.');
  const fallback = () => { const t = document.createElement('textarea'); t.value = s; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); ok ? done() : toast('Copy is not available here.'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, fallback); else fallback();
}

/* ---------- PDF ---------- */
function scopeCss(css) {
  css = css.replace(/@page\{[^}]*\}/g, '');
  const out = css.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => sel.split(',').map(p => { p = p.trim(); return p === ':root' || p === 'body' ? '#rp' : p === '*' ? '#rp *' : '#rp ' + p; }).join(',') + '{' + body + '}');
  return out + `#rp h1,#rp h2,#rp h3{color:inherit;font-family:'DM Sans',system-ui,sans-serif;text-wrap:initial}#rp,#rp *{font-family:'DM Sans',system-ui,sans-serif;letter-spacing:0}`;
}
const safeName = s => (String(s || 'Your organization').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim() || 'Your organization');
async function buildPdf(quality) {
  const inp = Object.assign(inputs(), {company:S.contact.company || 'Your organization', contact:S.contact.name || '', date:new Date().toISOString().slice(0, 10)});
  const out = RLA.run(inp, CFG), blocks = RLA.render(out, CFG), rep = buildReport(inp, out, blocks);
  const host = $('#rp'); host.innerHTML = `<style>${scopeCss(rep.css)}</style>${rep.body}`;
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const pages = $$('.pg', host), doc = new jspdf.jsPDF({unit:'mm', format:'a4', orientation:'portrait', compress:true});
    for (let i = 0; i < pages.length; i++) {
      const cv = await html2canvas(pages[i], {scale:2, backgroundColor:'#ffffff', logging:false, useCORS:true, windowWidth:794});
      if (i) doc.addPage();
      doc.addImage(cv.toDataURL('image/jpeg', quality || 0.92), 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    }
    doc.setProperties({title:'KEBS Revenue Leakage Report', author:'KEBS.AI', subject:'Revenue leakage assessment'});
    const blob = doc.output('blob'); window.__lastPdf = blob; window.__pdfPages = pages.length;
    return {blob, filename:`KEBS Revenue Leakage Report - ${safeName(inp.company)}.pdf`, pages:pages.length};
  } finally { host.innerHTML = ''; }
}
const NO_MAIL_MSG = 'The report can\'t be sent right now. Try again later.';
const toBase64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
async function sendReport(email, btn, sayErr, sayField, previous) {
  if (!REPORT_ENDPOINT && !MAIL_PREVIEW) { sayErr(NO_MAIL_MSG); return; }
  if (!window.jspdf || !window.html2canvas) { sayErr('The report tool is still loading. Try again in a moment.'); return; }
  const label = btn ? btn.textContent : ''; if (btn) { btn.disabled = true; btn.textContent = 'Sending your report…'; btn.setAttribute('aria-busy', 'true'); }
  try {
    const pdf = await buildPdf(0.85);
    if (!MAIL_PREVIEW) {
      const answers = {}; Object.keys(FIELD).forEach(k => { if (k === 'cur') return; if (S.dk[k]) answers[k] = 'unknown'; else if (isNum(S.ans[k])) answers[k] = S.ans[k]; });
      const T = OUT.totals, L = OUT.lines;
      const payload = { contact:{name:S.contact.name, email, company:S.contact.company || ''}, role:S.role, currency:cur(), page:location.href, answers, website:S.hp || '',
        resend:!!previous, previous:previous || '',
        results:{ verdict:OUT.text.verdict, score:OUT.score.total, band:OUT.score.band, confidence:OUT.confidence.level,
          totals:{ exposure:T.T1 != null ? T.exposure : null, T1:T.T1, T2:T.T2, locked:L.locked.value, opportunity:L.opportunity.value }, findings:OUT.text.findings.map(f => f.title) },
        pdf:{ filename:pdf.filename, data:await toBase64(pdf.blob) } };
      const r = await fetch(REPORT_ENDPOINT, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
      let j = {}; try { j = await r.json(); } catch (e) {}
      if (!r.ok || !j.ok) {
        if (j.error === 'personal_email') { sayField('Use your business email, not a personal or temporary one.'); return; }
        if (j.error === 'bad_email') { sayField('Enter a valid email address, like you@company.com.'); return; }
        if (j.error === 'rate_limited') { sayErr('Too many requests. Wait a few minutes and try again.'); return; }
        if (j.error === 'not_configured') { sayErr(NO_MAIL_MSG); return; }
        sayErr(NO_MAIL_MSG); return;
      }
    } else await new Promise(r => setTimeout(r, 400));
    S.mail = {state:'sent', to:email, editing:false}; renderResults();
    const h = $('#sentH'); h && (h.scrollIntoView({behavior:'smooth', block:'center'}), h.focus({preventScroll:true}));
  } catch (e) {
    window.__pdfErr = String(e && e.stack || e);
    sayErr(NO_MAIL_MSG);
  } finally { if (btn && document.body.contains(btn)) { btn.disabled = false; btn.textContent = label; btn.removeAttribute('aria-busy'); } }
}
async function makePdf(btn, msgEl) {
  const say = t => { if (msgEl) msgEl.textContent = t; };
  if (!window.jspdf || !window.html2canvas) { say('The PDF tool is still loading. Try again in a moment.'); return; }
  const label = btn.textContent; btn.textContent = 'Building PDF…'; btn.setAttribute('aria-busy', 'true');
  try {
    const {blob, filename} = await buildPdf();
    const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
    if (!dl) { fallbackDownload(msgEl, blob, filename); return; }
    await dl.save({filename, data:blob}); say('PDF saved.');
  } catch (e) {
    const c = e && e.code;
    if (c === 'declined') say('Download cancelled.');
    else if (['unavailable', 'host_unavailable', 'not_granted', 'capability_disabled', 'capability_removed'].includes(c)) fallbackDownload(msgEl, window.__lastPdf, `KEBS Revenue Leakage Report - ${safeName(S.contact.company)}.pdf`);
    else say('Could not build the PDF. Try again.');
    window.__pdfErr = String(e && e.stack || e);
  } finally { btn.textContent = label; btn.removeAttribute('aria-busy'); }
}
function fallbackDownload(msgEl, blob, filename) {
  try { if (blob) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); } } catch (e) {}
  let framed = false; try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (msgEl) msgEl.textContent = framed ? 'PDF ready. If nothing downloaded, this panel cannot save files. Open the page in its own tab and try again.' : 'Your PDF has downloaded.';
}

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = ['M17.2117 7.28652V17.2145C17.2117 18.945 15.6573 20.2505 13.9832 19.9165L6.27093 18.368L0.172852 24.592L13.6245 27.2637C16.6138 27.8708 19.6926 26.8995 21.8151 24.6833C23.459 22.9527 24.3859 20.645 24.3859 18.2467V0L17.2117 7.28652Z','M34.7797 7.28652V17.0625C34.7797 18.8841 36.4216 20.2505 38.1533 19.8861L45.7068 18.368L51.8272 24.592L38.392 27.2637C35.4067 27.8708 32.3313 26.8995 30.2117 24.6833C28.5398 22.9829 27.6143 20.6753 27.6143 18.277V0L34.7797 7.28652Z','M17.2117 50.8308V40.6712C17.2117 39.0641 15.7767 37.851 14.1925 38.1541L6.27093 39.7312L0.172852 33.514L13.6245 30.8454C16.6138 30.2389 19.6926 31.2093 21.8151 33.4232C23.459 35.1519 24.3859 37.4566 24.3859 39.8524V58.1093L17.2117 50.8308Z','M34.7884 50.8227V40.5002C34.7884 38.9519 36.1635 37.7982 37.658 38.1016L45.729 39.7108L51.8272 33.5173L38.3757 30.8455C35.3863 30.2384 32.3073 31.2099 30.1849 33.4261C28.5408 35.1568 27.6143 37.4642 27.6143 39.8627V58.1093L34.7884 50.8227Z'];
const DIRS = [[-1,-1],[1,-1],[-1,1],[1,1]].map(([x, y]) => [x * .707, y * .707]);
const NS = 'http://www.w3.org/2000/svg';
const mk = (t, a, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); p && p.appendChild(n); return n; };
const markG = (p, cx, cy, s) => mk('g', {transform:`translate(${cx} ${cy}) scale(${s}) translate(-26 -29.055)`}, p);
function decor(el, kind){
  let w = 0, h = 0, anims = [];
  const svg = mk('svg', {'aria-hidden':'true', focusable:'false'}); el.appendChild(svg);
  const anim = (n, kf, o) => { if (!RM) anims.push(n.animate(kf, o)); };
  const pulse = (g, d, s, delay) => { if (RM) return; const p = mk('path', {d, fill:'none', stroke:'#17A595', 'stroke-width':1.6 / s, 'stroke-linecap':'round', 'stroke-opacity':.55}, g); const L = p.getTotalLength(); p.setAttribute('stroke-dasharray', `6 ${L + 6}`); anim(p, [{strokeDashoffset:'6px'}, {strokeDashoffset:`${-L}px`}], {duration:9000, delay, iterations:Infinity, easing:'cubic-bezier(0.45,0,0.55,1)'}); };
  const V = {
    hero(){ const nar = w < 760, s = Math.min(h * (nar ? .55 : .95), w * .5) / 58, g = markG(svg, w - (nar ? 8 : 40), nar ? 30 : h * .2, s);
      P.forEach((d, i) => { const pg = mk('g', {}, g); mk('path', {d, fill:'#EEFAF8'}, pg); mk('path', {d, fill:'none', stroke:'#A6E5DB', 'stroke-width':1 / s}, pg); pulse(pg, d, s, i * 2250);
        anim(pg, [{transform:'translate(0px,0px)'}, {transform:`translate(${DIRS[i][0] * 1.4}px,${DIRS[i][1] * 1.4}px)`}], {duration:3200, delay:i * 400, iterations:Infinity, direction:'alternate', easing:'ease-in-out'}); });
      if (!nar) { const s2 = Math.min(h * .5, 260) / 26, g2 = markG(svg, -s2 * 4, h * .82, s2); mk('path', {d:P[1], fill:'#EEFAF8'}, g2); mk('path', {d:P[1], fill:'none', stroke:'#A6E5DB', 'stroke-width':1 / s2}, g2); }
    },
    faq(){ const nar = w < 760, s = Math.min(nar ? 80 : 150, w * .16) / 26, o = s * (nar ? 9 : 6);
      const tints = [['#FFE7DE','#FFC9B5'],['#ECE8F9','#CFC6F0'],['#E1EDF9','#B9D4F1'],['#EEFAF8','#A6E5DB']];
      [[0, -o, h * .14],[1, w + o, h * .38],[2, -o, h * .66],[3, w + o, h * .88]].forEach(([pi, x, y], k) => { const outer = mk('g', {}, svg), g = markG(outer, x, y, s), [f, sc] = tints[k];
        mk('path', {d:P[pi], fill:f}, g); mk('path', {d:P[pi], fill:'none', stroke:sc, 'stroke-width':1 / s}, g); outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{transform:'translateY(0px) rotate(0deg)'}, {transform:`translateY(${k % 2 ? 16 : -16}px) rotate(${k % 2 ? -6 : 6}deg)`}], {duration:5600 + k * 800, iterations:Infinity, direction:'alternate', easing:'ease-in-out'}); });
    },
    cta(){ const nar = w < 760, s = Math.min(h * (nar ? .45 : .62), w * .6, 360) / 58, g = markG(svg, w * .9, h * .52, s);
      const parts = P.map(d => { const pg = mk('g', {}, g); mk('path', {d, fill:'#0D7A6E', 'fill-opacity':.2, stroke:'#6FD1C3', 'stroke-opacity':.3, 'stroke-width':1 / s}, pg); return pg; });
      if (RM) return; parts.forEach((pg, i) => { pg.style.opacity = '0'; pg.style.transform = `translate(${DIRS[i][0] * 14}px,${DIRS[i][1] * 14}px)`; });
      const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); parts.forEach((pg, i) => { const a = pg.animate([{opacity:0, transform:pg.style.transform}, {opacity:1, transform:'translate(0px,0px)'}], {duration:1800, delay:i * 90, easing:'cubic-bezier(0.22,1,0.36,1)', fill:'forwards'}); a.onfinish = () => { pg.style.opacity = '1'; pg.style.transform = ''; }; }); }, {threshold:.3});
      io.observe(el); }
  };
  const build = () => { const r = el.getBoundingClientRect(), nw = Math.round(r.width), nh = Math.round(r.height); if (!nw || !nh || (nw === w && nh === h)) return; w = nw; h = nh; anims.forEach(a => a.cancel()); anims = []; svg.innerHTML = ''; svg.setAttribute('viewBox', `0 0 ${w} ${h}`); V[kind](); };
  const ro = new ResizeObserver(build); ro.observe(el); build();
}
if ($('#heroDeco')) decor($('#heroDeco'), 'hero');
renderForm(false);
window.__rla = {S, run: () => ({OUT, BL})};
})();

})();
