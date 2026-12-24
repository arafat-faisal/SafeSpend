
"use client";

import Link from "next/link";
import { useDemoData } from "@/context/DemoDataContext";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

export default function DashboardPage() {
  const { expenses, budgets } = useDemoData();

  // Total budget
  const totalBudget = budgets.reduce(
    (total, budget) => total + budget.limit,
    0
  );

  // Total expenses
  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Remaining budget
  const remaining = totalBudget - totalSpent;

  // Group expenses by month
  const monthlyData = expenses.reduce(
    (data, expense) => {
      const month = expense.date.slice(0, 7);
      const existing = data.find((item) => item.month === month);

      if (existing) {
        existing.total += expense.amount;
      } else {
        data.push({
          month: month,
          label: new Date(month + "-01T00:00:00").toLocaleDateString(
            "en-US",
            { month: "short", year: "2-digit" }
          ),
          total: expense.amount,
        });
      }

      return data;
    },
    [] as { month: string; label: string; total: number }[]
  );

  // Sort months chronologically
  monthlyData.sort((a, b) => a.month.localeCompare(b.month));

  // Calculate category-wise spending
  const categories = budgets.map((budget) => {
    const spent = expenses
      .filter((expense) => expense.category === budget.category)
      .reduce((total, expense) => total + expense.amount, 0);

    return {
      name: budget.category,
      spent: spent,
      limit: budget.limit,
    };
  });

  // Chart colors
  const pieColors = [
    "#14532D",
    "#267044",
    "#76A88A",
    "#A8CBB3",
    "#D69B28",
  ];

  // Pie chart data
  const pieData = categories.filter((category) => category.spent > 0);

  const pieTotal = pieData.reduce(
    (total, category) => total + category.spent,
    0
  );

  return (
    <div className="space-y-4">

      {/* Welcome Section */}
      <div>
        <p className="text-sm font-medium text-[#267044]">
          Welcome back! Here's an overview of your spending
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900">
          Dashboard
        </h1>
      </div>

      {/* Main Dashboard */}
      <div className="grid items-start gap-3 xl:grid-cols-5">

        {/* LEFT SECTION */}
        <div className="flex min-w-0 flex-col gap-3 xl:col-span-2">

          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-2">

            {/* Total Expenses */}
            <div className="min-w-0 rounded-xl border border-[#C9DDCE] bg-white p-3 shadow-sm">
              <p className="text-xs font-medium text-gray-500">
                Total Expenses
              </p>

              <h2 className="mt-2 break-words text-base font-bold text-gray-900">
                ৳{totalSpent.toLocaleString("en-BD")}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {expenses.length} transactions
              </p>
            </div>

            {/* Total Budget */}
            <div className="min-w-0 rounded-xl border border-[#C9DDCE] bg-white p-3 shadow-sm">
              <p className="text-xs font-medium text-gray-500">
                Total Budget
              </p>

              <h2 className="mt-2 break-words text-base font-bold text-gray-900">
                ৳{totalBudget.toLocaleString("en-BD")}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {budgets.length} categories
              </p>
            </div>

            {/* Remaining Budget */}
            <div className="min-w-0 rounded-xl border border-[#C9DDCE] bg-white p-3 shadow-sm">
              <p className="text-xs font-medium text-gray-500">
                Remaining Budget
              </p>

              <h2
                className={
                  "mt-2 break-words text-base font-bold " +
                  (remaining >= 0 ? "text-[#267044]" : "text-red-600")
                }
              >
                ৳{remaining.toLocaleString("en-BD")}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Budget left
              </p>
            </div>

          </div>

          {/* Budget Overview */}
          <div className="rounded-2xl border border-[#C9DDCE] bg-white p-4 shadow-sm">

            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Budget Overview
              </h2>

              <Link
                href="/budgets"
                className="text-sm font-semibold text-[#267044] hover:text-[#0B3B20]"
              >
                View All →
              </Link>
            </div>

            <div className="space-y-3">

              {categories.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-500">
                  No budgets added yet.
                </p>
              ) : (
                categories.map((category) => {
                  const percentage =
                    category.limit > 0
                      ? Math.min(
                          (category.spent / category.limit) * 100,
                          100
                        )
                      : 0;

                  const overBudget = category.spent > category.limit;

                  return (
                    <div key={category.name}>

                      <div className="mb-1.5 flex justify-between gap-2">
                        <span className="text-sm font-medium text-gray-800">
                          {category.name}
                        </span>

                        <span className="text-xs text-gray-500">
                          ৳{category.spent.toLocaleString("en-BD")} / ৳{category.limit.toLocaleString("en-BD")}
                        </span>
                      </div>

                      <div className="h-2.5 overflow-hidden rounded-full bg-[#E8F0EA]">
                        <div
                          className={
                            "h-full rounded-full " +
                            (overBudget ? "bg-red-500" : "bg-[#267044]")
                          }
                          style={{ width: percentage + "%" }}
                        />
                      </div>

                      {overBudget && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          Over budget
                        </p>
                      )}

                    </div>
                  );
                })
              )}

            </div>
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="flex min-w-0 flex-col gap-3 xl:col-span-3">

          {/* Monthly Expenses Bar Chart */}
          <div className="rounded-2xl border border-[#C9DDCE] bg-white p-4 shadow-sm">

            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              Monthly Expenses
            </h2>

            {monthlyData.length === 0 ? (
              <div className="flex h-[170px] items-center justify-center rounded-xl bg-[#F5F9F6]">
                <p className="text-sm text-gray-500">
                  No expense data available.
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-[#F7FAF8] p-2">
                <ResponsiveContainer width="100%" height={170}>
                  <BarChart
                    data={monthlyData}
                    margin={{ top: 8, right: 12, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="4 5"
                      vertical={false}
                      stroke="#E1EBE4"
                    />

                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 12, fill: "#64756A" }}
                      axisLine={false}
                      tickLine={false}
                      tickMargin={8}
                    />

                    <YAxis
                      tick={{ fontSize: 11, fill: "#64756A" }}
                      axisLine={false}
                      tickLine={false}
                      width={45}
                    />

                    <Tooltip
                      cursor={{ fill: "#E8F2EB" }}
                      formatter={(value) =>
                        "৳" + Number(value).toLocaleString("en-BD")
                      }
                      labelFormatter={(label) => "Month: " + label}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #C9DDCE",
                        backgroundColor: "#FFFFFF",
                        boxShadow: "0 4px 12px rgba(20,83,45,0.08)",
                      }}
                    />

                    <Bar
                      dataKey="total"
                      fill="#267044"
                      radius={[9, 9, 2, 2]}
                      barSize={42}
                      maxBarSize={48}
                      activeBar={{ fill: "#14532D" }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Category-wise Expenses Donut Chart */}
          <div className="rounded-2xl border border-[#C9DDCE] bg-white p-3 shadow-sm">

            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              Category-wise Expenses
            </h2>

            {pieData.length === 0 ? (
              <div className="flex h-[150px] items-center justify-center rounded-xl bg-[#F5F9F6]">
                <p className="text-sm text-gray-500">
                  No expense data available.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 items-center gap-2 rounded-xl bg-[#F7FAF8] p-2">

                {/* Donut Chart */}
                <div className="relative min-w-0">

                  <ResponsiveContainer width="100%" height={150}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="spent"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={62}
                        innerRadius={43}
                        paddingAngle={3}
                        stroke="#FFFFFF"
                        strokeWidth={3}
                      >
                        {pieData.map((category, index) => (
                          <Cell
                            key={category.name}
                            fill={pieColors[index % pieColors.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        formatter={(value) =>
                          "৳" + Number(value).toLocaleString("en-BD")
                        }
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #C9DDCE",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Center Total */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs text-gray-500">
                      Total Spent
                    </span>

                    <span className="mt-1 text-base font-bold text-gray-900">
                      ৳{pieTotal.toLocaleString("en-BD")}
                    </span>
                  </div>

                </div>

                {/* Category Legend */}
                <div className="min-w-0 space-y-3 pl-2">
                  {pieData.map((category, index) => (
                    <div
                      key={category.name}
                      className="flex items-center gap-2"
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{
                          backgroundColor: pieColors[index % pieColors.length],
                        }}
                      />

                      <span className="truncate text-sm font-medium text-gray-700">
                        {category.name}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>

        </div>

      </div>

      {/* Recent Expenses */}
      <div className="no-print rounded-2xl border border-[#C9DDCE] bg-white p-4 shadow-sm">

        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Expenses
          </h2>

          <Link
            href="/expenses"
            className="text-sm font-semibold text-[#267044] hover:text-[#0B3B20]"
          >
            View All →
          </Link>
        </div>

        {expenses.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-500">
            No expenses recorded yet.
          </p>
        ) : (
          <div className="space-y-2">

            {expenses.slice(0, 3).map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-[#EAF2EC] p-3"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {expense.title}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {expense.category} · {expense.date}
                  </p>
                </div>

                <p className="font-semibold text-gray-900">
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
