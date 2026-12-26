
"use client";

import { useEffect, useState } from "react";
import { useDemoData } from "@/context/DemoDataContext";

export default function BudgetsPage() {
  const { budgets, expenses, updateBudget } = useDemoData();

  const [limits, setLimits] = useState(
    budgets.map((budget) => budget.limit)
  );
  const [savedIndex, setSavedIndex] = useState<number | null>(null);

  useEffect(() => {
    setLimits(budgets.map((budget) => budget.limit));
  }, [budgets]);

  // Change a category's budget limit locally
  function updateLimit(index: number, value: string) {
    const newLimits = [...limits];
    newLimits[index] = value === "" ? 0 : Number(value);
    setLimits(newLimits);
  }

  // Persist a category's budget limit to Supabase
  async function saveCategoryBudget(index: number, category: string) {
    const limit = limits[index];
    if (limit <= 0) return;
    const err = await updateBudget(category, limit);
    if (err) {
      alert(err);
      return;
    }
    setSavedIndex(index);
    setTimeout(() => setSavedIndex(null), 1500);
  }

  // Calculate total budget and spending
  const totalBudget = limits.reduce(
    (total, limit) => total + limit, 0
  );

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount, 0
  );

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-[#267044]">
          Plan your spending
        </p>

        <h1 className="mt-1 text-3xl font-bold text-gray-900">
          Budgets
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Set spending limits and track your category-wise expenses.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-5 sm:grid-cols-2">

        <div className="rounded-2xl border border-[#C9DDCE] bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Budget</p>

          <h2 className="mt-2 text-3xl font-bold text-[#14532D]">
            ৳{totalBudget.toLocaleString("en-BD")}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#C9DDCE] bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Spent</p>

          <h2 className="mt-2 text-3xl font-bold text-[#14532D]">
            ৳{totalSpent.toLocaleString("en-BD")}
          </h2>
        </div>

      </div>

      {/* Budget categories */}
      <div className="rounded-2xl border border-[#C9DDCE] bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-xl font-bold text-gray-900">
          Category Budgets
        </h2>

        <div className="space-y-5">

          {budgets.map((budget, index) => {

            // Calculate spending for this category
            const spent = expenses
              .filter((expense) => expense.category === budget.category)
              .reduce((total, expense) => total + expense.amount, 0);

            const limit = limits[index];

            const percentage =
              limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;

            const remaining = limit - spent;
            const isOverBudget = spent > limit;
            const isWarning = spent >= limit * 0.8 && spent <= limit;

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

                    <div className="mt-1 flex items-center justify-end gap-2">
                      <input
                        type="number"
                        min="1"
                        value={limit === 0 ? "" : limit}
                        onChange={(e) => updateLimit(index, e.target.value)}
                        className="w-36 rounded-lg border border-[#C9DDCE] bg-white px-3 py-2 text-right font-semibold text-gray-900 outline-none focus:border-[#267044]"
                      />
                      <button
                        type="button"
                        onClick={() => saveCategoryBudget(index, budget.category)}
                        className="rounded-lg bg-[#14532D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B3B20]"
                      >
                        {savedIndex === index ? "Saved!" : "Save"}
                      </button>
                    </div>
                  </div>

                </div>

                {/* Progress bar */}
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#C9DDCE]">

                  <div
                    className={`h-full rounded-full ${
                      isOverBudget ? "bg-red-500" : "bg-[#267044]"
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
                      <p className="mt-4 rounded-lg bg-yellow-100 p-3 text-sm font-semibold text-yellow-800">
                                 Warning: You have used 80% of your budget!
                       </p>
                      ) : null}

                {/* Remaining amount */}
                <div className="mt-3 flex flex-col justify-between gap-2 text-sm sm:flex-row">

                  <p className="text-gray-600">
                    {Math.round((spent / (limit || 1)) * 100)}% used
                  </p>

                  <p className={isOverBudget ? "font-semibold text-red-600" : "font-semibold text-[#267044]"}>
                    {isOverBudget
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
