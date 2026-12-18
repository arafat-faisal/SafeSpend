
"use client";

import Link from "next/link";
import { useDemoData } from "@/context/DemoDataContext";

export default function DashboardPage() {
  const { expenses, budgets } = useDemoData();

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const totalBudget = budgets.reduce(
    (total, budget) => total + budget.limit,
    0
  );

  const remaining = totalBudget - totalSpent;

  const categories = budgets.map((budget) => {
    const spent = expenses
      .filter((expense) => expense.category === budget.category)
      .reduce((total, expense) => total + expense.amount, 0);

    return {
      name: budget.category,
      spent,
      limit: budget.limit,
    };
  });

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div>
        <p className="text-sm text-emerald-400">Your financial overview</p>
        <h1 className="mt-1 text-3xl font-bold text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Welcome back! Here's an overview of your spending.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
          <p className="text-sm text-slate-400">Total Expenses</p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            ৳{totalSpent.toLocaleString("en-BD")}
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            {expenses.length} transactions
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
          <p className="text-sm text-slate-400">Total Budget</p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            ৳{totalBudget.toLocaleString("en-BD")}
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            Across {budgets.length} categories
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
          <p className="text-sm text-slate-400">Remaining Budget</p>
          <h2 className={`mt-2 text-2xl font-bold ${remaining >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            ৳{remaining.toLocaleString("en-BD")}
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            Budget minus expenses
          </p>
        </div>
      </div>

      {/* Category overview */}
      <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            Budget Overview
          </h2>
          <Link
            href="/budgets"
            className="text-sm text-emerald-400 hover:text-emerald-300"
          >
            Manage Budgets →
          </Link>
        </div>

        <div className="space-y-6">
          {categories.map((category) => {
            const percentage =
              category.limit > 0
                ? Math.min((category.spent / category.limit) * 100, 100)
                : 0;

            const overBudget = category.spent > category.limit;

            return (
              <div key={category.name}>
                <div className="mb-2 flex justify-between gap-3">
                  <span className="text-sm font-medium text-white">
                    {category.name}
                  </span>
                  <span className="text-sm text-slate-400">
                    ৳{category.spent.toLocaleString("en-BD")} / ৳
                    {category.limit.toLocaleString("en-BD")}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      overBudget ? "bg-red-500" : "bg-emerald-500"
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent expenses */}
      <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            Recent Expenses
          </h2>
          <Link
            href="/expenses"
            className="text-sm text-emerald-400 hover:text-emerald-300"
          >
            View All →
          </Link>
        </div>

        {expenses.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-400">
            No expenses recorded yet.
          </p>
        ) : (
          <div className="space-y-3">
            {expenses.slice(0, 5).map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b1726] p-4"
              >
                <div>
                  <p className="font-medium text-white">{expense.title}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {expense.category} · {expense.date}
                  </p>
                </div>

                <p className="font-semibold text-white">
                  ৳{expense.amount.toLocaleString("en-BD")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
