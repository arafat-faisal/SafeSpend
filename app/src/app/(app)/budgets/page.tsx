
"use client";

import { useState } from "react";
import { useDemoData } from "@/context/DemoDataContext";

export default function BudgetsPage() {
  const { budgets, expenses } = useDemoData();

  const [limits, setLimits] = useState(
    budgets.map((budget) => budget.limit)
  );

  function updateLimit(index: number, value: string) {
    const newLimits = [...limits];
    newLimits[index] = Number(value);
    setLimits(newLimits);
  }

  const totalBudget = limits.reduce((total, limit) => total + limit, 0);

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <p className="text-sm text-emerald-400">Plan your spending</p>
        <h1 className="mt-1 text-3xl font-bold text-white">Budgets</h1>
        <p className="mt-2 text-sm text-slate-400">
          Set spending limits and track your category-wise expenses.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
          <p className="text-sm text-slate-400">Total Budget</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            ৳{totalBudget.toLocaleString("en-BD")}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
          <p className="text-sm text-slate-400">Total Spent</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            ৳{totalSpent.toLocaleString("en-BD")}
          </h2>
        </div>
      </div>

      {/* Budget categories */}
      <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
        <h2 className="mb-6 text-lg font-semibold text-white">
          Category Budgets
        </h2>

        <div className="space-y-6">
          {budgets.map((budget, index) => {
            const spent = expenses
              .filter((expense) => expense.category === budget.category)
              .reduce((total, expense) => total + expense.amount, 0);

            const limit = limits[index];
            const percentage =
              limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;

            const remaining = limit - spent;
            const isOverBudget = spent > limit;

            return (
              <div
                key={budget.category}
                className="rounded-xl border border-slate-800 bg-[#0b1726] p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-semibold text-white">
                      {budget.category}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Spent: ৳{spent.toLocaleString("en-BD")}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-sm text-slate-400">Budget Limit</p>
                    <input
                      type="number"
                      min="1"
                      value={limit}
                      onChange={(e) => updateLimit(index, e.target.value)}
                      className="mt-1 w-36 rounded-lg border border-slate-700 bg-[#07111f] px-3 py-2 text-right font-semibold text-white outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isOverBudget ? "bg-red-500" : "bg-emerald-500"
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="mt-3 flex flex-col justify-between gap-2 text-sm sm:flex-row">
                  <p className="text-slate-400">
                    {Math.round((spent / (limit || 1)) * 100)}% used
                  </p>

                  <p className={isOverBudget ? "text-red-400" : "text-emerald-400"}>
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
