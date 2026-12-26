
"use client";

import { useEffect, useState } from "react";
import { useDemoData } from "@/context/DemoDataContext";

export default function ReportsPage() {
  const { expenses, budgets } = useDemoData();

  const [selectedMonth, setSelectedMonth] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const today = new Date();
      const currentMonth =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
      setSelectedMonth(currentMonth);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const monthlyExpenses = expenses.filter((expense) =>
    expense.date.startsWith(selectedMonth)
  );

  const monthlyTotal = monthlyExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const totalBudget = budgets.reduce(
    (total, budget) => total + budget.limit,
    0
  );

  const monthlyRemaining = totalBudget - monthlyTotal;

  const monthlyCategories = budgets.map((budget) => {
    const spent = monthlyExpenses
      .filter((expense) => expense.category === budget.category)
      .reduce((total, expense) => total + expense.amount, 0);

    return {
      name: budget.category,
      spent,
      limit: budget.limit,
    };
  });

  return (
    <div className="space-y-6">

      <div className="no-print">
        <h1 className="text-xl font-bold text-emerald-950 lg:text-2xl">Reports</h1>
        <p className="text-xs text-slate-600">
          View and download your monthly financial reports
        </p>
      </div>

      <div
        id="monthly-report"
        className="rounded-xl border border-emerald-950/10 bg-white p-5 shadow-[0_1px_3px_rgba(20,83,45,0.06)]"
      >
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#C9DDCE] pb-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Monthly Report
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Select a month to generate your report.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="min-h-[44px] rounded-lg border border-emerald-950/15 px-3 py-1.5 text-sm md:min-h-[38px]"
            />

            <button
              onClick={() => window.print()}
              disabled={!selectedMonth}
              className="min-h-[44px] rounded-lg bg-[#14532D] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0B3B20] active:scale-[0.98] disabled:opacity-50 md:min-h-[38px]"
            >
              Save as PDF
            </button>
          </div>
        </div>

        <div className="mb-6 border-b border-[#C9DDCE] pb-4">
          <h2 className="text-2xl font-bold text-[#14532D]">
            SafeSpend
          </h2>

          <p className="mt-1 text-lg font-semibold text-gray-900">
            Personal Finance Summary
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Report for: {selectedMonth || "Loading..."}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-[#EAF2EC] p-4">
            <p className="text-sm text-gray-500">Total Expenses</p>
            <h3 className="mt-2 text-xl font-bold text-gray-900">
              ৳{monthlyTotal.toLocaleString("en-BD")}
            </h3>
          </div>

          <div className="rounded-xl bg-[#EAF2EC] p-4">
            <p className="text-sm text-gray-500">Transactions</p>
            <h3 className="mt-2 text-xl font-bold text-gray-900">
              {monthlyExpenses.length}
            </h3>
          </div>

          <div className="rounded-xl bg-[#EAF2EC] p-4">
            <p className="text-sm text-gray-500">Monthly Budget</p>
            <h3 className="mt-2 text-xl font-bold tabular-nums text-gray-900">
              ৳{totalBudget.toLocaleString("en-BD")}
            </h3>
          </div>

          <div className="rounded-xl bg-[#EAF2EC] p-4">
            <p className="text-sm text-gray-500">Remaining Budget</p>
            <h3
              className={`mt-2 text-xl font-bold tabular-nums ${
                totalBudget === 0
                  ? "text-slate-600"
                  : monthlyRemaining >= 0
                    ? "text-[#267044]"
                    : "text-red-600"
              }`}
            >
              {totalBudget === 0
                ? "Not set"
                : `৳${monthlyRemaining.toLocaleString("en-BD")}`}
            </h3>
          </div>
        </div>

        <h3 className="mb-3 mt-8 text-lg font-semibold text-gray-900">
          Category-wise Spending
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#C9DDCE] bg-[#EAF2EC]">
              <tr>
                <th className="p-3">Category</th>
                <th className="p-3 text-right">Spent</th>
                <th className="p-3 text-right">Budget</th>
              </tr>
            </thead>

            <tbody>
              {monthlyCategories.map((category) => (
                <tr key={category.name} className="border-b border-gray-100">
                  <td className="p-3">{category.name}</td>
                  <td className="p-3 text-right">
                    ৳{category.spent.toLocaleString("en-BD")}
                  </td>
                  <td className="p-3 text-right">
                    ৳{category.limit.toLocaleString("en-BD")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mb-3 mt-8 text-lg font-semibold text-gray-900">
          Expense Details
        </h3>

        {monthlyExpenses.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-500">
            No expenses recorded for this month.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#C9DDCE] bg-[#EAF2EC]">
                <tr>
                  <th className="p-3">Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Date</th>
                  <th className="p-3 text-right">Amount</th>
                </tr>
              </thead>

              <tbody>
                {monthlyExpenses.map((expense) => (
                  <tr key={expense.id} className="border-b border-gray-100">
                    <td className="p-3">{expense.title}</td>
                    <td className="p-3">{expense.category}</td>
                    <td className="p-3">{expense.date}</td>
                    <td className="p-3 text-right font-semibold">
                      ৳{expense.amount.toLocaleString("en-BD")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
