// HomeBudget app: hash router, saved state, and the working controls.
// The site keeps its data in localStorage under "homebudget-v1": the
// seed data from data.js loads on first visit, and every transaction
// or goal contribution the household adds is stored there and shown
// on every page. Nothing leaves the browser.

import { CATEGORIES, GOALS, TRANSACTIONS, categoryById } from "./data.js";
import { mountDashboard, mountReports, renderBudget, renderDashboard, renderGoals, renderReports, renderTransactions } from "./views.js";

const STORAGE_KEY = "homebudget-v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.transactions) && Array.isArray(saved.goals)) {
        return saved;
      }
    }
  } catch (error) {
    // A damaged save is ignored and the seed data is used instead.
  }
  return { transactions: [...TRANSACTIONS], goals: GOALS.map((g) => ({ ...g })) };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // Private mode can refuse storage; the page still works in memory.
  }
}

const state = loadState();

// Remembers, for this visit only, that a transaction was just added,
// so the confirmation note can survive the re-render that follows.
let addedNoteVisible = false;

const ROUTES = [
  { hash: "#/", title: "Dashboard", render: renderDashboard, mount: mountDashboard },
  { hash: "#/transactions", title: "Transactions", render: renderTransactions },
  { hash: "#/budget", title: "Budget", render: renderBudget },
  { hash: "#/goals", title: "Goals", render: renderGoals },
  { hash: "#/reports", title: "Reports", render: renderReports, mount: mountReports },
];

function currentRoute() {
  const hash = window.location.hash || "#/";
  return ROUTES.find((r) => r.hash === hash) || ROUTES[0];
}

function render() {
  const route = currentRoute();
  document.title = `HomeBudget — ${route.title}`;
  const page = document.getElementById("page");
  page.innerHTML = route.render(state);
  if (route.hash === "#/transactions" && addedNoteVisible) {
    const note = document.getElementById("tx-added");
    if (note) note.hidden = false;
    addedNoteVisible = false;
  }
  document.querySelectorAll("nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === route.hash);
    if (link.getAttribute("href") === route.hash) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (route.mount) route.mount(state);
  if (route.hash === "#/transactions") wireTransactions();
  if (route.hash === "#/goals") wireGoals();
  window.scrollTo(0, 0);
}

function wireTransactions() {
  const form = document.getElementById("add-tx");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get("amount"));
    if (!amount || amount <= 0) return;
    state.transactions.unshift({
      date: String(data.get("date")),
      desc: String(data.get("desc")).trim(),
      cat: String(data.get("cat")),
      amount,
      type: String(data.get("type")),
    });
    saveState(state);
    addedNoteVisible = true;
    render();
  });
  const catFilter = document.getElementById("filter-cat");
  const typeFilter = document.getElementById("filter-type");
  const query = document.getElementById("filter-q");
  const apply = () => {
    const rows = [...document.querySelectorAll("#tx-body tr")];
    let shown = 0;
    for (const row of rows) {
      const okCat = !catFilter.value || row.dataset.cat === catFilter.value;
      const okType = !typeFilter.value || row.dataset.type === typeFilter.value;
      const okQuery = !query.value || row.textContent.toLowerCase().includes(query.value.toLowerCase());
      const show = okCat && okType && okQuery;
      row.style.display = show ? "" : "none";
      if (show) shown += 1;
    }
    document.getElementById("tx-empty").hidden = shown > 0;
  };
  catFilter.addEventListener("change", apply);
  typeFilter.addEventListener("change", apply);
  query.addEventListener("input", apply);
}

function wireGoals() {
  document.querySelectorAll(".goal-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const amount = Number(new FormData(form).get("amount"));
      if (!amount || amount <= 0) return;
      const goal = state.goals.find((g) => g.id === form.dataset.goal);
      if (!goal) return;
      goal.saved = Math.min(goal.target, goal.saved + amount);
      saveState(state);
      render();
    });
  });
}

window.addEventListener("hashchange", render);
render();
