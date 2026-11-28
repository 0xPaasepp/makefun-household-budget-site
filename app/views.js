// HomeBudget views: one render function per page. Each returns the
// page's HTML as a string; app.js inserts it into #page and then the
// page's mount function wires up its charts and controls.

import { CATEGORIES, GOALS, HOUSEHOLD, MONTHS, categoryById, monthSpent, spentByCategory } from "./data.js";
import { drawBars, drawDonut } from "./charts.js";

export function money(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(amount) {
  return "$" + Math.round(amount).toLocaleString("en-US");
}

function shortDate(iso) {
  const parts = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months[Number(parts[1]) - 1] + " " + Number(parts[2]);
}

function budgetBar(spent, budget) {
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const over = spent > budget;
  const cls = over ? "bar-fill over" : "bar-fill ok";
  return `<div class="bar"><div class="${cls}" style="width:${pct}%"></div></div>
    <p class="bar-note">${money(spent)} of ${money(budget)} &middot; ${pct}%${over ? " &middot; over budget" : ""}</p>`;
}

export function renderDashboard(state) {
  const tx = state.transactions;
  const spent = monthSpent(tx);
  const saved = HOUSEHOLD.income - spent;
  const rate = Math.round((saved / HOUSEHOLD.income) * 100);
  const slices = CATEGORIES.filter((c) => c.id !== "savings" && c.id !== "income")
    .map((c) => ({ label: c.label, value: spentByCategory(tx, c.id), color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const topCats = CATEGORIES.filter((c) => c.id !== "savings")
    .map((c) => ({ ...c, spent: spentByCategory(tx, c.id) }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 4);
  const planned = CATEGORIES.filter((c) => c.id !== "savings").reduce((s, c) => s + c.budget, 0);
  const recent = [...tx].slice(0, 6);
  const legend = slices.slice(0, 6).map((s) =>
    `<li><span class="dot" style="background:${s.color}"></span>${s.label}<b>${money0(s.value)}</b></li>`).join("");
  const topBars = topCats.map((c) =>
    `<div class="budget-row"><div class="budget-head"><span>${c.label}</span><span>${money(c.spent)} / ${money(c.budget)}</span></div>${budgetBar(c.spent, c.budget)}</div>`).join("");
  const rows = recent.map((t) => {
    const cat = categoryById(t.cat);
    const sign = t.type === "in" ? "+" : "−";
    return `<tr><td>${shortDate(t.date)}</td><td>${t.desc}</td><td><span class="tag" style="--tag:${cat.color}">${cat.label}</span></td><td class="num ${t.type}">${sign}${money(t.amount)}</td></tr>`;
  }).join("");
  const goalCards = GOALS.slice(0, 2).map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<div class="goal-mini"><div class="goal-head"><span>${g.name}</span><b>${pct}%</b></div>
      <div class="bar"><div class="bar-fill ok" style="width:${pct}%"></div></div>
      <p class="bar-note">${money(g.saved)} of ${money(g.target)}</p></div>`;
  }).join("");
  return `
  <section class="hero">
    <div><p class="eyebrow">November 2026 &middot; ${HOUSEHOLD.name}</p>
    <h1>Your money, in one calm place.</h1>
    <p class="lede">Income, spending, budgets and savings goals for the whole household — no spreadsheets, no surprises.</p></div>
    <div class="hero-card"><p class="muted">Left in the November budget</p><p class="big">${money(planned - spent)}</p>
    <p class="muted">Saved so far: <b class="good">${money(saved)}</b> (${rate}% of income)</p></div>
  </section>
  <section class="cards">
    <div class="stat"><p class="muted">Income</p><p class="stat-num good">+${money(HOUSEHOLD.income)}</p><p class="muted">3 sources</p></div>
    <div class="stat"><p class="muted">Spent</p><p class="stat-num bad">−${money(spent)}</p><p class="muted">excl. savings transfer</p></div>
    <div class="stat"><p class="muted">Saved</p><p class="stat-num good">${money(saved)}</p><p class="muted">${rate}% savings rate</p></div>
    <div class="stat"><p class="muted">Budget used</p><p class="stat-num">${Math.round((spent / planned) * 100)}%</p><p class="muted">of ${money(planned)} planned</p></div>
  </section>
  <section class="grid-2">
    <div class="panel"><h2>Where the money went</h2>
      <div class="donut-wrap"><canvas id="donut" width="260" height="260" aria-label="Spending by category"></canvas>
      <ul class="legend">${legend}</ul></div></div>
    <div class="panel"><h2>Income vs spending</h2>
      <canvas id="trend" class="trend" aria-label="Monthly income and spending, June to November"></canvas>
      <p class="legend-line"><span class="swatch in"></span> Income <span class="swatch out"></span> Spending</p></div>
  </section>
  <section class="grid-2">
    <div class="panel"><h2>Biggest budgets</h2>${topBars}<p><a class="link" href="#/budget">See the full budget &rarr;</a></p></div>
    <div class="panel"><h2>Savings goals</h2>${goalCards}<p><a class="link" href="#/goals">All four goals &rarr;</a></p></div>
  </section>
  <section class="panel"><h2>Recent transactions</h2>
    <table class="tx"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>${rows}</tbody></table>
    <p><a class="link" href="#/transactions">All November transactions &rarr;</a></p></section>`;
}

export function mountDashboard(state) {
  const tx = state.transactions;
  const spent = monthSpent(tx);
  const slices = CATEGORIES.filter((c) => c.id !== "savings" && c.id !== "income")
    .map((c) => ({ label: c.label, value: spentByCategory(tx, c.id), color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  drawDonut(document.getElementById("donut"), slices, "spent", money0(spent));
  drawBars(document.getElementById("trend"), MONTHS);
}

export function renderTransactions(state) {
  const cats = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("");
  const rows = state.transactions.map((t) => {
    const cat = categoryById(t.cat);
    const sign = t.type === "in" ? "+" : "−";
    return `<tr data-cat="${t.cat}" data-type="${t.type}"><td>${shortDate(t.date)}</td><td>${t.desc}</td><td><span class="tag" style="--tag:${cat.color}">${cat.label}</span></td><td class="num ${t.type}">${sign}${money(t.amount)}</td></tr>`;
  }).join("");
  return `
  <h1>Transactions</h1>
  <p class="lede">Every dollar in and out for November 2026. Add one below and it saves to this browser.</p>
  <section class="panel"><h2>Add a transaction</h2>
    <form id="add-tx" class="form">
      <label>Date <input type="date" name="date" value="2026-11-28" required></label>
      <label>Description <input type="text" name="desc" placeholder="e.g. Trader Joe's" required></label>
      <label>Category <select name="cat">${cats}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Type <select name="type"><option value="out">Spending</option><option value="in">Income</option></select></label>
      <button class="btn" type="submit">Add transaction</button>
    </form><p id="tx-added" class="ok-msg" hidden>Added — it is in the list and the totals above.</p></section>
  <section class="panel"><h2>November 2026 — ${state.transactions.length} transactions</h2>
    <div class="filters">
      <label>Category <select id="filter-cat"><option value="">All categories</option>${cats}</select></label>
      <label>Type <select id="filter-type"><option value="">All</option><option value="out">Spending</option><option value="in">Income</option></select></label>
      <label>Search <input type="search" id="filter-q" placeholder="Search description"></label>
    </div>
    <table class="tx"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody id="tx-body">${rows}</tbody></table>
    <p id="tx-empty" class="muted" hidden>No transactions match those filters.</p></section>`;
}

export function renderBudget(state) {
  const tx = state.transactions;
  const rows = CATEGORIES.map((c) => {
    const spent = spentByCategory(tx, c.id);
    const left = c.budget - spent;
    return `<div class="budget-row"><div class="budget-head"><span><span class="dot" style="background:${c.color}"></span>${c.label}</span>
      <span>${money(spent)} spent &middot; <b class="${left < 0 ? "bad" : "good"}">${left < 0 ? "over by " + money(-left) : money(left) + " left"}</b></span></div>
      ${budgetBar(spent, c.budget)}</div>`;
  }).join("");
  const planned = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  const spent = monthSpent(tx);
  return `
  <h1>Monthly budget</h1>
  <p class="lede">November 2026 plan: ${money(planned)} across ${CATEGORIES.length} categories. Spent so far: ${money(spent)}.</p>
  <section class="panel"><h2>By category</h2>${rows}
  <p class="muted">Budgets are set for the month; edit one on the dashboard's budget page in a future visit — the plan above is the household's agreed November plan.</p></section>`;
}

export function renderGoals() {
  const cards = GOALS.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const left = g.target - g.saved;
    return `<article class="panel goal-card"><h2>${g.name}</h2><p class="muted">${g.note}</p>
      <p class="goal-nums"><b>${money(g.saved)}</b> saved of ${money(g.target)} &middot; ${money(left)} to go</p>
      <div class="bar big"><div class="bar-fill ok" style="width:${pct}%"></div></div>
      <p class="bar-note">${pct}% funded</p>
      <form class="goal-form" data-goal="${g.id}"><label>Add funds ($) <input type="number" name="amount" min="1" step="1" placeholder="100" required></label>
      <button class="btn small" type="submit">Add to goal</button></form></article>`;
  }).join("");
  const totalSaved = GOALS.reduce((s, g) => s + g.saved, 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede">${money(totalSaved)} saved toward ${money(totalTarget)} across four goals. Small, steady transfers beat one big one.</p>
  <section class="grid-2">${cards}</section>`;
}

export function renderReports(state) {
  const tx = state.transactions;
  const spent = monthSpent(tx);
  const saved = HOUSEHOLD.income - spent;
  const rate = Math.round((saved / HOUSEHOLD.income) * 100);
  const top = CATEGORIES.filter((c) => c.id !== "savings")
    .map((c) => ({ ...c, spent: spentByCategory(tx, c.id) }))
    .sort((a, b) => b.spent - a.spent);
  const biggest = top[0];
  const avgMonth = Math.round(MONTHS.reduce((s, m) => s + m.spent, 0) / MONTHS.length);
  const rows = top.map((c) =>
    `<tr><td><span class="dot" style="background:${c.color}"></span>${c.label}</td><td class="num">${money(c.spent)}</td><td class="num">${money(c.budget)}</td><td class="num">${Math.round((c.spent / spent) * 100)}%</td></tr>`).join("");
  return `
  <h1>November report</h1>
  <p class="lede">The month in numbers, and what to do about it.</p>
  <section class="cards">
    <div class="stat"><p class="muted">Income</p><p class="stat-num good">+${money(HOUSEHOLD.income)}</p></div>
    <div class="stat"><p class="muted">Spent</p><p class="stat-num bad">−${money(spent)}</p></div>
    <div class="stat"><p class="muted">Saved</p><p class="stat-num good">${money(saved)}</p></div>
    <div class="stat"><p class="muted">Savings rate</p><p class="stat-num">${rate}%</p></div>
  </section>
  <section class="grid-2">
    <div class="panel"><h2>Income vs spending</h2>
      <canvas id="trend" class="trend" aria-label="Monthly income and spending, June to November"></canvas>
      <p class="legend-line"><span class="swatch in"></span> Income <span class="swatch out"></span> Spending</p></div>
    <div class="panel"><h2>What the numbers say</h2>
      <ul class="insights">
        <li><b>${biggest.label}</b> is the biggest cost at ${money(biggest.spent)} — ${Math.round((biggest.spent / spent) * 100)}% of all spending.</li>
        <li>Average monthly spending over the last six months is ${money(avgMonth)}; November is ${spent < avgMonth ? money(avgMonth - spent) + " below" : money(spent - avgMonth) + " above"} that average.</li>
        <li>A ${rate}% savings rate beats the 20% rule of thumb by ${rate - 20} points — the auto-transfer on the 1st is doing the work.</li>
        <li>Dining out is ${money(spentByCategory(tx, "dining"))} against a ${money(categoryById("dining").budget)} budget; one fewer takeout dinner a week frees about $80 a month.</li>
      </ul></div>
  </section>
  <section class="panel"><h2>Spending by category</h2>
    <table class="tx"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget</th><th class="num">Share</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}

export function mountReports() {
  drawBars(document.getElementById("trend"), MONTHS);
}
