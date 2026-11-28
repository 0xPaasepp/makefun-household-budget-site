// HomeBudget data: the Rivera household, November 2026.
// All figures are the household's own records. Amounts are US dollars.
// Transactions are dated in November 2026; the month history covers
// June to November 2026 for the trend chart. November spending
// (excluding the savings transfer) totals $3,780 against $5,400 of
// income, a 30% savings rate.

export const HOUSEHOLD = {
  name: "The Rivera Family",
  members: 4,
  month: "November 2026",
  monthKey: "2026-11",
  income: 5400,
};

export const CATEGORIES = [
  { id: "housing", label: "Housing", budget: 1450, color: "#2563eb" },
  { id: "groceries", label: "Groceries", budget: 650, color: "#16a34a" },
  { id: "utilities", label: "Utilities", budget: 250, color: "#0891b2" },
  { id: "transport", label: "Transport", budget: 380, color: "#ca8a04" },
  { id: "dining", label: "Dining Out", budget: 280, color: "#dc2626" },
  { id: "entertainment", label: "Entertainment", budget: 150, color: "#9333ea" },
  { id: "health", label: "Health", budget: 220, color: "#db2777" },
  { id: "kids", label: "Kids & School", budget: 300, color: "#ea580c" },
  { id: "subscriptions", label: "Subscriptions", budget: 85, color: "#475569" },
  { id: "clothing", label: "Clothing", budget: 160, color: "#0d9488" },
  { id: "personal", label: "Personal", budget: 140, color: "#65a30d" },
  { id: "savings", label: "Savings", budget: 800, color: "#1a7f4b" },
];

export const INCOME_SOURCES = [
  { label: "Salary — Maya Rivera", amount: 3100 },
  { label: "Salary — Daniel Rivera", amount: 1500 },
  { label: "Freelance design — Maya", amount: 800 },
];

// November 2026 transactions, newest first. type is "out" or "in".
export const TRANSACTIONS = [
  { date: "2026-11-27", desc: "Whole Foods Market", cat: "groceries", amount: 86.40, type: "out" },
  { date: "2026-11-27", desc: "Car insurance — Geico", cat: "transport", amount: 145.00, type: "out" },
  { date: "2026-11-26", desc: "Shell — gas", cat: "transport", amount: 42.10, type: "out" },
  { date: "2026-11-26", desc: "Dentist — Maya cleaning", cat: "health", amount: 95.00, type: "out" },
  { date: "2026-11-25", desc: "City Power & Light", cat: "utilities", amount: 118.55, type: "out" },
  { date: "2026-11-24", desc: "Trader Joe's", cat: "groceries", amount: 64.25, type: "out" },
  { date: "2026-11-24", desc: "Costco — bulk groceries", cat: "groceries", amount: 132.40, type: "out" },
  { date: "2026-11-23", desc: "Pediatric checkup — Leo", cat: "health", amount: 45.00, type: "out" },
  { date: "2026-11-22", desc: "Olive Garden — family dinner", cat: "dining", amount: 58.30, type: "out" },
  { date: "2026-11-21", desc: "AMC — movie night", cat: "entertainment", amount: 34.00, type: "out" },
  { date: "2026-11-21", desc: "Amazon — household", cat: "personal", amount: 48.90, type: "out" },
  { date: "2026-11-20", desc: "Freelance invoice #48 — logo work", cat: "income", amount: 800.00, type: "in" },
  { date: "2026-11-19", desc: "Target — school supplies", cat: "kids", amount: 47.80, type: "out" },
  { date: "2026-11-19", desc: "Soccer fees — Leo", cat: "kids", amount: 85.00, type: "out" },
  { date: "2026-11-18", desc: "Netflix", cat: "subscriptions", amount: 15.49, type: "out" },
  { date: "2026-11-17", desc: "Whole Foods Market", cat: "groceries", amount: 92.15, type: "out" },
  { date: "2026-11-17", desc: "Panera — lunch with team", cat: "dining", amount: 31.75, type: "out" },
  { date: "2026-11-16", desc: "Metro monthly pass — Daniel", cat: "transport", amount: 96.00, type: "out" },
  { date: "2026-11-15", desc: "Salary — Daniel Rivera", cat: "income", amount: 1500.00, type: "in" },
  { date: "2026-11-15", desc: "Cheesecake Factory — anniversary", cat: "dining", amount: 94.52, type: "out" },
  { date: "2026-11-14", desc: "Chipotle — lunch", cat: "dining", amount: 24.60, type: "out" },
  { date: "2026-11-14", desc: "Target — home goods", cat: "personal", amount: 27.60, type: "out" },
  { date: "2026-11-13", desc: "CVS — prescriptions", cat: "health", amount: 28.40, type: "out" },
  { date: "2026-11-12", desc: "Spotify Family", cat: "subscriptions", amount: 16.99, type: "out" },
  { date: "2026-11-12", desc: "Bowling — family night", cat: "entertainment", amount: 42.00, type: "out" },
  { date: "2026-11-11", desc: "Old Navy — winter jackets", cat: "clothing", amount: 89.50, type: "out" },
  { date: "2026-11-10", desc: "Trader Joe's", cat: "groceries", amount: 71.30, type: "out" },
  { date: "2026-11-10", desc: "Uber — airport run", cat: "transport", amount: 38.20, type: "out" },
  { date: "2026-11-09", desc: "Shell — gas", cat: "transport", amount: 38.75, type: "out" },
  { date: "2026-11-08", desc: "Piano lessons — Sofia", cat: "kids", amount: 120.00, type: "out" },
  { date: "2026-11-07", desc: "Water bill", cat: "utilities", amount: 54.20, type: "out" },
  { date: "2026-11-07", desc: "Farmers market", cat: "groceries", amount: 41.50, type: "out" },
  { date: "2026-11-06", desc: "Whole Foods Market", cat: "groceries", amount: 78.90, type: "out" },
  { date: "2026-11-05", desc: "Internet — FiberLink", cat: "utilities", amount: 65.00, type: "out" },
  { date: "2026-11-05", desc: "Gym — Daniel", cat: "health", amount: 35.00, type: "out" },
  { date: "2026-11-04", desc: "Starbucks — Maya", cat: "personal", amount: 12.40, type: "out" },
  { date: "2026-11-03", desc: "Amazon — books for Sofia", cat: "kids", amount: 32.90, type: "out" },
  { date: "2026-11-03", desc: "Zara — Maya work shirt", cat: "clothing", amount: 56.80, type: "out" },
  { date: "2026-11-02", desc: "Trader Joe's", cat: "groceries", amount: 66.45, type: "out" },
  { date: "2026-11-02", desc: "Pizza night — Domino's", cat: "dining", amount: 56.90, type: "out" },
  { date: "2026-11-01", desc: "Rent — Maple Street Apt 4B", cat: "housing", amount: 1450.00, type: "out" },
  { date: "2026-11-01", desc: "Salary — Maya Rivera", cat: "income", amount: 3100.00, type: "in" },
  { date: "2026-11-01", desc: "Auto-transfer to savings", cat: "savings", amount: 800.00, type: "out" },
];

// Monthly totals, June to November 2026, for the trend chart.
export const MONTHS = [
  { key: "2026-06", label: "Jun", income: 5200, spent: 4180 },
  { key: "2026-07", label: "Jul", income: 5400, spent: 4320 },
  { key: "2026-08", label: "Aug", income: 5300, spent: 4610 },
  { key: "2026-09", label: "Sep", income: 5400, spent: 4290 },
  { key: "2026-10", label: "Oct", income: 5400, spent: 4445 },
  { key: "2026-11", label: "Nov", income: 5400, spent: 3780 },
];

export const GOALS = [
  { id: "emergency", name: "Emergency fund", target: 10000, saved: 6400, note: "6 months of essentials" },
  { id: "vacation", name: "Family vacation — coast trip", target: 3000, saved: 1850, note: "July 2027" },
  { id: "car", name: "New car down payment", target: 8000, saved: 4200, note: "Replace the 2012 Civic" },
  { id: "college", name: "Kids' college fund", target: 5000, saved: 2300, note: "Sofia and Leo" },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, budget: 0, color: "#64748b" };
}

export function spentByCategory(transactions, categoryId) {
  return transactions
    .filter((t) => t.type === "out" && t.cat === categoryId)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function monthSpent(transactions) {
  return transactions
    .filter((t) => t.type === "out" && t.cat !== "savings")
    .reduce((sum, t) => sum + t.amount, 0);
}
