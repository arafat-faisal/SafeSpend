"use client";

import { useState } from "react";
import { useDemoData } from "@/context/DemoDataContext";
import {
  generateSmartBudgets,
  type SmartBudgetResult,
} from "@/lib/smartBudget";

export default function BudgetsPage() {
  const { budgets, expenses, budgetMonth, setBudgetMonth, updateBudget } =
    useDemoData();

  // Only store unsaved user edits per category; saved limits come directly from context
  const [draftLimits, setDraftLimits] = useState<Record<string, number>>({});
  const limits = budgets.map((b) =>
    b.category in draftLimits ? draftLimits[b.category] : b.limit
  );
  const [savedIndex, setSavedIndex] = useState<number | null>(null);

  // Add Custom Category state (ER Diagram: USER creates CATEGORY)
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryLimit, setNewCategoryLimit] = useState("");
  const [addingCategory, setAddingCategory] = useState(false);

  // Smart Budget Generator state
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [adaptToHistory, setAdaptToHistory] = useState(true);
  const [suggestion, setSuggestion] = useState<SmartBudgetResult | null>(null);
  const [applyingAll, setApplyingAll] = useState(false);
  const [appliedAllFlash, setAppliedAllFlash] = useState(false);
  const [appliedMessage, setAppliedMessage] = useState("");

  // Change a category's budget limit locally
  function updateLimit(index: number, value: string) {
    const category = budgets[index].category;
    setDraftLimits((prev) => ({
      ...prev,
      [category]: value === "" ? 0 : Number(value),
    }));
  }

  // Persist a single category's budget limit to Supabase
  async function saveCategoryBudget(index: number, category: string) {
    const limit = limits[index];
    if (limit <= 0) {
      alert("Please enter a valid budget amount greater than 0.");
      return;
    }
    const err = await updateBudget(category, limit, budgetMonth);
    if (err) {
      alert(err);
      return;
    }
    setDraftLimits((prev) => {
      const next = { ...prev };
      delete next[category];
      return next;
    });
    setSavedIndex(index);
    setTimeout(() => setSavedIndex(null), 1500);
  }

  // Create a custom category and save its monthly budget in Supabase
  async function handleAddCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = newCategoryName.trim();
    const limitNum = Number(newCategoryLimit);
    if (!cleanName) {
      alert("Please enter a category name.");
      return;
    }
    if (!limitNum || limitNum <= 0) {
      alert("Please enter a monthly budget limit greater than 0.");
      return;
    }

    setAddingCategory(true);
    const err = await updateBudget(cleanName, limitNum, budgetMonth);
    setAddingCategory(false);
    if (err) {
      alert(err);
      return;
    }
    setNewCategoryName("");
    setNewCategoryLimit("");
  }

  // Run the Hybrid Tiered + Historical Blend algorithm
  function handleGenerate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const income = Number(monthlyIncome);
    if (!income || income <= 0) {
      alert("Please enter a valid monthly income greater than 0.");
      return;
    }
    setAppliedMessage("");
    setSuggestion(generateSmartBudgets(income, expenses, adaptToHistory));
  }

  // Apply all 5 suggested category budgets to Supabase in one click
  async function handleApplyAll() {
    if (!suggestion) return;
    setApplyingAll(true);
    setAppliedMessage("");

    for (const item of suggestion.suggestions) {
      if (item.limit > 0) {
        const err = await updateBudget(item.category, item.limit, budgetMonth);
        if (err) {
          setDraftLimits({});
          setApplyingAll(false);
          alert(`Could not save ${item.category}: ${err}`);
          return;
        }
      }
    }

    setDraftLimits({});
    setApplyingAll(false);
    setAppliedAllFlash(true);
    setAppliedMessage(`All 5 smart budgets saved for ${budgetMonth}!`);
    setTimeout(() => setAppliedAllFlash(false), 1500);
  }

  // Scope spending on /budgets to the selected month (Activity Diagram 5)
  const monthExpenses = budgetMonth
    ? expenses.filter((e) => e.date.startsWith(budgetMonth))
    : expenses;
  const totalBudget = limits.reduce((total, limit) => total + limit, 0);
  const totalSpent = monthExpenses.reduce((total, expense) => total + expense.amount, 0);

  return (
    <div className="space-y-6">

      {/* Page heading + Month Selector (Activity Diagram 5: Select Category and Month) */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-emerald-950 lg:text-2xl">
            Budgets
          </h1>
          <p className="text-xs text-slate-600">
            Set monthly category limits, add custom categories, or generate smart budgets from your income
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="budget-month" className="text-xs font-medium text-slate-600">
            Month:
          </label>
          <input
            id="budget-month"
            type="month"
            value={budgetMonth}
            onChange={(e) => {
              setDraftLimits({});
              setBudgetMonth(e.target.value);
            }}
            className="min-h-[44px] rounded-lg border border-emerald-950/15 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 outline-none focus:border-[#267044] md:min-h-[38px]"
          />
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Budget</p>
          <h2 className="mt-1.5 text-2xl font-bold tabular-nums text-[#14532D]">
            ৳{totalBudget.toLocaleString("en-BD")}
          </h2>
        </div>

        <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Spent</p>
          <h2 className="mt-1.5 text-2xl font-bold tabular-nums text-[#14532D]">
            ৳{totalSpent.toLocaleString("en-BD")}
          </h2>
        </div>
      </div>

      {/* Smart Budget Generator Card */}
      <div className="rounded-xl border border-emerald-950/10 bg-gradient-to-br from-[#14532D] to-[#267044] p-5 text-white shadow-sm">
        <div className="mb-4">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#D5F1DC]">
            Smart Algorithm · Tiered + Adaptive
          </span>
          <h2 className="mt-2 text-xl font-bold">
            Smart Budget Generator
          </h2>
          <p className="mt-1 text-sm text-white/80">
            Enter your monthly income to get personalized category limits and a savings target.
          </p>
        </div>

        <form onSubmit={handleGenerate} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label
              htmlFor="monthly-income"
              className="mb-1.5 block text-xs font-medium text-white/90"
            >
              Monthly Income (৳)
            </label>
            <input
              id="monthly-income"
              type="number"
              min="1"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(e.target.value)}
              placeholder="e.g. 40000"
              className="min-h-[44px] w-full rounded-xl border border-white/20 bg-white px-4 py-2.5 text-base font-semibold text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#B8DCC3]"
            />
          </div>

          <button
            type="submit"
            className="min-h-[44px] shrink-0 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-[#14532D] transition-all duration-150 hover:bg-[#D5F1DC] active:scale-[0.98]"
          >
            Generate Suggestions
          </button>
        </form>

        <label className="mt-3 flex min-h-[44px] cursor-pointer items-center gap-2 text-xs text-white/90">
          <input
            type="checkbox"
            checked={adaptToHistory}
            onChange={(e) => setAdaptToHistory(e.target.checked)}
            className="h-4 w-4 accent-[#B8DCC3]"
          />
          Adapt to my past spending (70% income tier + 30% spending history)
        </label>

        {/* Preview of generated suggestions */}
        {suggestion && (
          <div className="animate-fade-in-up mt-5 rounded-xl bg-white p-5 text-gray-900">
            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#267044]">
                  {suggestion.tierLabel} · {suggestion.usedHistory ? "Hybrid Blend" : "Baseline Tier"}
                </p>
                <p className="mt-0.5 text-sm text-gray-600">
                  Savings Reserve ({suggestion.savingsRate}%):{" "}
                  <span className="font-bold text-[#14532D]">
                    ৳{suggestion.savingsAmount.toLocaleString("en-BD")}
                  </span>{" "}
                  · Spendable:{" "}
                  <span className="font-bold text-gray-900">
                    ৳{suggestion.spendableAmount.toLocaleString("en-BD")}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleApplyAll}
                disabled={applyingAll}
                className="min-h-[44px] shrink-0 rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0B3B20] active:scale-[0.98] disabled:opacity-60"
              >
                {applyingAll
                  ? "Applying..."
                  : appliedAllFlash
                    ? "Saved ✓"
                    : "Apply All Budgets"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {suggestion.suggestions.map((item) => (
                <div
                  key={item.category}
                  className="rounded-xl border border-[#C9DDCE] bg-[#EAF2EC] p-3 text-center"
                >
                  <p className="text-xs font-medium text-gray-600">
                    {item.category}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#14532D]">
                    ৳{item.limit.toLocaleString("en-BD")}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.weightPct}% share
                  </p>
                </div>
              ))}
            </div>

            {appliedMessage && (
              <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#14532D]">
                {appliedMessage}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Budget categories + Add Custom Category */}
      <div className="rounded-xl border border-emerald-950/10 bg-white p-5 shadow-[0_1px_3px_rgba(20,83,45,0.06)]">
        <div className="mb-5 flex flex-col justify-between gap-4 border-b border-emerald-950/10 pb-5 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-lg font-bold text-emerald-950">
              Category Budgets
            </h2>
            <p className="text-xs text-slate-500">
              Add a custom category or update limits for {budgetMonth || "this month"}
            </p>
          </div>

          <form onSubmit={handleAddCategory} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="New category (e.g. Health)"
              className="min-h-[44px] w-48 rounded-lg border border-emerald-950/15 bg-[#F8FAF9] px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-[#267044] md:min-h-[38px]"
            />
            <input
              type="number"
              min="1"
              value={newCategoryLimit}
              onChange={(e) => setNewCategoryLimit(e.target.value)}
              placeholder="Limit (৳)"
              className="min-h-[44px] w-28 rounded-lg border border-emerald-950/15 bg-[#F8FAF9] px-3 py-1.5 text-sm tabular-nums text-slate-900 outline-none focus:border-[#267044] md:min-h-[38px]"
            />
            <button
              type="submit"
              disabled={addingCategory}
              className="min-h-[44px] rounded-lg bg-[#14532D] px-4 py-1.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0B3B20] active:scale-[0.98] disabled:opacity-60 md:min-h-[38px]"
            >
              {addingCategory ? "Adding..." : "+ Add Category"}
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {budgets.map((budget, index) => {
            const spent = monthExpenses
              .filter((expense) => expense.category === budget.category)
              .reduce((total, expense) => total + expense.amount, 0);

            const limit = limits[index];
            const percentage =
              limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;

            const remaining = limit - spent;
            const isOverBudget = limit > 0 && spent >= limit;
            const isWarning = limit > 0 && spent >= limit * 0.8 && !isOverBudget;

            return (
              <div
                key={budget.category}
                className="rounded-xl border border-[#C9DDCE] bg-[#EAF2EC] p-5"
              >
                {/* Category and budget limit */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {budget.category}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      Spent: ৳{spent.toLocaleString("en-BD")}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <label className="text-sm text-gray-600">
                      Budget Limit
                    </label>

                    <div className="mt-1 flex items-center gap-2 sm:justify-end">
                      <input
                        type="number"
                        min="1"
                        placeholder="Set limit"
                        value={limit === 0 ? "" : limit}
                        onChange={(e) => updateLimit(index, e.target.value)}
                        className="min-h-[44px] w-32 rounded-lg border border-emerald-950/15 bg-white px-3 py-1.5 text-right font-semibold tabular-nums text-emerald-950 outline-none placeholder:font-normal placeholder:text-slate-400 focus:border-[#267044] md:min-h-[38px]"
                      />
                      <button
                        type="button"
                        onClick={() => saveCategoryBudget(index, budget.category)}
                        className="min-h-[44px] min-w-[74px] rounded-lg bg-[#14532D] px-4 py-1.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0B3B20] active:scale-[0.98] md:min-h-[38px]"
                      >
                        {savedIndex === index ? "Saved ✓" : "Save"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Progress bar (matches /dashboard colors: red >= 100%, amber >= 80%, green < 80%) */}
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#C9DDCE]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${
                      isOverBudget
                        ? "bg-red-500"
                        : isWarning
                          ? "bg-amber-500"
                          : "bg-[#267044]"
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                {/* Budget alert */}
                {isOverBudget ? (
                  <p className="mt-4 rounded-lg bg-red-100 p-3 text-sm font-semibold text-red-700">
                    Alert: You have exceeded your budget!
                  </p>
                ) : isWarning ? (
                  <p className="mt-4 rounded-lg bg-amber-100 p-3 text-sm font-semibold text-amber-800">
                    Warning: You have used 80% or more of your budget!
                  </p>
                ) : null}

                {/* Remaining amount */}
                <div className="mt-3 flex flex-col justify-between gap-2 text-sm sm:flex-row">
                  <p className="text-gray-600">
                    {limit > 0
                      ? `${Math.round((spent / limit) * 100)}% used`
                      : "No budget set"}
                  </p>

                  <p
                    className={
                      limit <= 0
                        ? "font-medium text-slate-500"
                        : isOverBudget
                          ? "font-semibold text-red-600"
                          : "font-semibold text-[#267044]"
                    }
                  >
                    {limit <= 0
                      ? "Enter a limit above or use Smart Budget Generator"
                      : isOverBudget
                        ? `৳${Math.abs(remaining).toLocaleString("en-BD")} over budget`
                        : `৳${remaining.toLocaleString("en-BD")} remaining`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
