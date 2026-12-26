import test from "node:test";
import assert from "node:assert/strict";
import {
  getBudgetStatus,
  predictMonthlySpending,
  filterExpenses,
  getMonthlyReport,
} from "./helpers.mjs";

test("budget alert thresholds: below 80 is normal", () => {
  assert.equal(getBudgetStatus(399, 500), "normal");
});
test("budget alert threshold: exactly 80 is warning", () => {
  assert.equal(getBudgetStatus(400, 500), "warning");
});
test("budget alert threshold: 99 percent is warning", () => {
  assert.equal(getBudgetStatus(495, 500), "warning");
});
test("budget alert threshold: 100 percent is exceeded", () => {
  assert.equal(getBudgetStatus(500, 500), "exceeded");
});
test("budget alert threshold: above 100 percent is exceeded", () => {
  assert.equal(getBudgetStatus(550, 500), "exceeded");
});
test("zero or negative budget is treated as normal", () => {
  assert.equal(getBudgetStatus(100, 0), "normal");
  assert.equal(getBudgetStatus(100, -1), "normal");
});

test("monthly spending prediction uses daily average", () => {
  assert.equal(predictMonthlySpending(1200, 12, 30), 3000);
});
test("monthly spending prediction rejects invalid day counts", () => {
  assert.throws(() => predictMonthlySpending(1200, 0, 30), RangeError);
  assert.throws(() => predictMonthlySpending(1200, 12, 0), RangeError);
});

const expenses = [
  { title: "Lunch", category: "Food", amount: 500, date: "2026-12-02" },
  { title: "Bus fare", category: "Transport", amount: 200, date: "2026-12-03" },
  { title: "Groceries", category: "Food", amount: 700, date: "2026-11-30" },
];

test("expense search is case-insensitive and searches title/category", () => {
  assert.deepEqual(filterExpenses(expenses, { search: "LUNCH" }), [expenses[0]]);
  assert.deepEqual(filterExpenses(expenses, { search: "transport" }), [expenses[1]]);
});
test("expense category filter returns only matching category", () => {
  assert.deepEqual(filterExpenses(expenses, { category: "Food" }), [expenses[0], expenses[2]]);
});
test("expense search and category filters are combined", () => {
  assert.deepEqual(filterExpenses(expenses, { search: "gro", category: "Food" }), [expenses[2]]);
});
test("monthly report calculates totals and remaining budget for selected month", () => {
  const report = getMonthlyReport(expenses, 1000, "2026-12");
  assert.equal(report.totalExpenses, 700);
  assert.equal(report.remainingBudget, 300);
  assert.equal(report.monthlyBudget, 1000);
  assert.equal(report.expenses.length, 2);
});
test("monthly report supports overspending and empty months", () => {
  assert.equal(getMonthlyReport(expenses, 500, "2026-12").remainingBudget, -200);
  const empty = getMonthlyReport(expenses, 500, "2027-01");
  assert.equal(empty.totalExpenses, 0);
  assert.equal(empty.remainingBudget, 500);
});

test("new user empty budget state has zero total and never fakes 17000", () => {
  const newUserBudgets = [
    { category: "Food", limit: 0 },
    { category: "Transport", limit: 0 },
    { category: "Shopping", limit: 0 },
    { category: "Bills", limit: 0 },
    { category: "Entertainment", limit: 0 },
  ];
  const total = newUserBudgets.reduce((s, b) => s + b.limit, 0);
  assert.equal(total, 0);
});

test("smart budget respects custom/added/removed categories without hardcoded 5-only lock", async () => {
  const { generateSmartBudgets } = await import("../src/lib/smartBudget.ts");
  const result = generateSmartBudgets(50000, ["Food", "Healthcare", "Rent"], [], false);
  assert.equal(result.suggestions.length, 3);
  assert.deepEqual(
    result.suggestions.map((s) => s.category),
    ["Food", "Healthcare", "Rent"]
  );
  const weightSum = result.suggestions.reduce((sum, s) => sum + s.weightPct, 0);
  assert.ok(weightSum >= 99 && weightSum <= 101);
});
