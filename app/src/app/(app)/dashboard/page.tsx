"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
  const { expenses, budgets, budgetMonth, setBudgetMonth } = useDemoData();
  const [readAlerts, setReadAlerts] = useState<string[]>([]);

  // Active month state (loaded inside useEffect so Next.js prerender stays deterministic)
  const [monthInfo, setMonthInfo] = useState({
    currentMonth: "",
    daysPassed: 1,
    daysInMonth: 30,
  });
  const selectedMonth = budgetMonth || monthInfo.currentMonth;

  useEffect(() => {
    const timer = setTimeout(() => {
      const today = new Date();
      const ym = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
      setMonthInfo({
        currentMonth: ym,
        daysPassed: Math.max(today.getDate(), 1),
        daysInMonth: new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate(),
      });

      try {
        const saved = localStorage.getItem("safespend_read_alerts");
        if (saved) setReadAlerts(JSON.parse(saved));
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  function markAlertRead(id: string) {
    setReadAlerts((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem("safespend_read_alerts", JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  // Scope KPIs, category bars, donut chart, and alerts to the active month
  const activeMonth = selectedMonth || monthInfo.currentMonth;
  const monthExpenses = activeMonth
    ? expenses.filter((e) => e.date.startsWith(activeMonth))
    : [];

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = totalBudget - totalSpent;

  // Spending prediction (uses selected month if it is the current month, or full total for past months)
  const isCurrentMonth = activeMonth === monthInfo.currentMonth && activeMonth !== "";
  const daysPassed = isCurrentMonth ? Math.max(monthInfo.daysPassed, 1) : monthInfo.daysInMonth;
  const dailyAvg = totalSpent > 0 && daysPassed > 0 ? totalSpent / daysPassed : 0;
  const projectedMonthTotal = isCurrentMonth
    ? Math.round(dailyAvg * monthInfo.daysInMonth)
    : totalSpent;

  // Group ALL expenses by month for the Monthly Expenses bar chart (label formatted as "Dec '26")
  const monthlyData = expenses.reduce(
    (data, expense) => {
      const month = expense.date.slice(0, 7);
      const existing = data.find((item) => item.month === month);

      if (existing) {
        existing.total += expense.amount;
      } else {
        const dt = new Date(month + "-01T00:00:00");
        const shortMonth = dt.toLocaleDateString("en-US", { month: "short" });
        const shortYear = String(dt.getFullYear()).slice(-2);
        data.push({
          month,
          label: `${shortMonth} '${shortYear}`,
          total: expense.amount,
        });
      }

      return data;
    },
    [] as { month: string; label: string; total: number }[]
  );
  monthlyData.sort((a, b) => a.month.localeCompare(b.month));

  // Category-wise spending for the active month
  const categories = budgets.map((budget) => {
    const spent = monthExpenses
      .filter((e) => e.category === budget.category)
      .reduce((sum, e) => sum + e.amount, 0);

    return {
      name: budget.category,
      spent,
      limit: budget.limit,
    };
  });

  // Budget Guardian alerts (80% warning, 100% exceeded)
  const alerts = categories
    .filter((c) => c.limit > 0 && c.spent >= c.limit * 0.8)
    .map((c) => {
      const level = c.spent >= c.limit ? "exceeded" : "warning";
      const id = `${activeMonth}-${c.name}-${level}`;
      const pct = Math.round((c.spent / c.limit) * 100);
      return {
        id,
        category: c.name,
        level,
        message:
          level === "exceeded"
            ? `${c.name} reached ${pct}% of budget (exceeded limit).`
            : `${c.name} reached ${pct}% of budget (80% warning).`,
      };
    });
  const unreadAlerts = alerts.filter((a) => !readAlerts.includes(a.id));

  const pieColors = ["#14532D", "#267044", "#76A88A", "#A8CBB3", "#D69B28"];
  const pieData = categories.filter((c) => c.spent > 0);
  const pieTotal = pieData.reduce((sum, c) => sum + c.spent, 0);

  return (
    <div className="space-y-5">

      {/* Header + Month Selector (single compact row) */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-emerald-950 lg:text-2xl">
            Dashboard
          </h1>
          <p className="text-xs text-slate-600">
            Monthly overview of your expenses, budgets, and alerts
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="dash-month" className="text-xs font-medium text-slate-600">
            Month:
          </label>
          <input
            id="dash-month"
            type="month"
            value={selectedMonth}
            onChange={(e) => setBudgetMonth(e.target.value)}
            className="min-h-[44px] rounded-lg border border-emerald-950/15 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 outline-none focus:border-[#267044] md:min-h-[38px]"
          />
        </div>
      </div>

      {/* Top Row: 3 Full-Width KPI Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Expenses</p>
          <h2 className="mt-1.5 text-2xl font-bold tabular-nums text-emerald-950">
            ৳{totalSpent.toLocaleString("en-BD")}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {monthExpenses.length} transactions in {activeMonth || "..."}
          </p>
        </div>

        <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Budget</p>
          <h2 className="mt-1.5 text-2xl font-bold tabular-nums text-[#14532D]">
            ৳{totalBudget.toLocaleString("en-BD")}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {budgets.length} categories
          </p>
        </div>

        <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Remaining Budget</p>
          <h2
            className={
              "mt-1.5 text-2xl font-bold tabular-nums " +
              (totalBudget === 0
                ? "text-slate-700"
                : remaining >= 0
                  ? "text-[#267044]"
                  : "text-red-600")
            }
          >
            {totalBudget === 0
              ? "৳0"
              : `৳${remaining.toLocaleString("en-BD")}`}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {totalBudget === 0
              ? "No budget set yet"
              : remaining >= 0
                ? "Budget left"
                : "Over monthly budget"}
          </p>
        </div>
      </div>

      {/* Second Row: Spending Prediction & Alert Center */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#267044]">
            Spending Prediction
          </p>
          {totalSpent === 0 ? (
            <p className="mt-2 text-sm text-slate-500">
              Add expenses in {activeMonth || "this month"} to see your end-of-month projection.
            </p>
          ) : (
            <>
              <h2 className="mt-1.5 text-2xl font-bold tabular-nums text-emerald-950">
                ৳{projectedMonthTotal.toLocaleString("en-BD")}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {isCurrentMonth
                  ? `Projected end-of-month total (৳${Math.round(dailyAvg).toLocaleString("en-BD")}/day across ${monthInfo.daysInMonth} days).`
                  : `Total recorded spending for ${activeMonth}.`}
              </p>
              <p
                className={
                  "mt-1.5 text-xs font-semibold " +
                  (totalBudget === 0
                    ? "text-slate-500"
                    : projectedMonthTotal > totalBudget
                      ? "text-red-600"
                      : "text-[#267044]")
                }
              >
                {totalBudget === 0
                  ? "Set category budgets on /budgets to compare against a limit."
                  : projectedMonthTotal > totalBudget
                    ? "Likely to exceed monthly budget"
                    : "On track to stay within budget"}
              </p>
            </>
          )}
        </div>

        <div className="rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#267044]">
              Budget Guardian Alerts
            </p>
            <span className="rounded-full bg-[#EAF2EC] px-2.5 py-0.5 text-xs font-semibold text-[#14532D]">
              {unreadAlerts.length} unread
            </span>
          </div>

          {alerts.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">
              All categories are below 80% usage for {activeMonth || "this month"}.
            </p>
          ) : (
            <div className="mt-2.5 space-y-2">
              {alerts.map((alert) => {
                const isRead = readAlerts.includes(alert.id);
                return (
                  <div
                    key={alert.id}
                    className={`flex flex-col justify-between gap-2 rounded-lg px-3 py-2 text-xs sm:flex-row sm:items-center ${
                      alert.level === "exceeded"
                        ? "bg-red-50 text-red-700"
                        : "bg-amber-50 text-amber-800"
                    } ${isRead ? "opacity-60" : ""}`}
                  >
                    <span className="font-medium">{alert.message}</span>
                    {!isRead && (
                      <button
                        type="button"
                        onClick={() => markAlertRead(alert.id)}
                        className="min-h-[44px] shrink-0 rounded-md px-2 font-semibold underline hover:bg-black/5 md:min-h-[32px]"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Row 3: Charts Side-by-Side (balanced heights) */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Monthly Expenses Bar Chart */}
        <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)]">
          <h2 className="mb-2 text-base font-semibold text-emerald-950">
            Monthly Expenses
          </h2>

          {monthlyData.length === 0 ? (
            <div className="flex h-[210px] items-center justify-center rounded-lg bg-[#F5F9F6]">
              <p className="text-sm text-slate-500">
                No expense data available.
              </p>
            </div>
          ) : (
            <div className="rounded-lg bg-[#F7FAF8] p-2">
              <ResponsiveContainer width="100%" height={210}>
                <BarChart
                  data={monthlyData}
                  margin={{ top: 8, right: 12, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="4 5" vertical={false} stroke="#E1EBE4" />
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
                    width={48}
                  />
                  <Tooltip
                    cursor={{ fill: "#E8F2EB" }}
                    formatter={(value) => "৳" + Number(value).toLocaleString("en-BD")}
                    labelFormatter={(label) => "Month: " + label}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #C9DDCE",
                      backgroundColor: "#FFFFFF",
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
        <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)]">
          <h2 className="mb-2 text-base font-semibold text-emerald-950">
            Category-wise Expenses
          </h2>

          {pieData.length === 0 ? (
            <div className="flex h-[210px] items-center justify-center rounded-lg bg-[#F5F9F6]">
              <p className="text-sm text-slate-500">
                No expenses in {activeMonth || "this month"}.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-3 rounded-lg bg-[#F7FAF8] p-2 sm:grid-cols-2">
              <div className="relative min-w-0">
                <ResponsiveContainer width="100%" height={210}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="spent"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={66}
                      innerRadius={45}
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
                      formatter={(value) => "৳" + Number(value).toLocaleString("en-BD")}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #C9DDCE",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-500">Total Spent</span>
                  <span className="mt-0.5 text-base font-bold tabular-nums text-emerald-950">
                    ৳{pieTotal.toLocaleString("en-BD")}
                  </span>
                </div>
              </div>

              <div className="min-w-0 space-y-2 pl-1">
                {pieData.map((category, index) => (
                  <div key={category.name} className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: pieColors[index % pieColors.length] }}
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

      {/* Row 4: Budget Overview + Recent Expenses Side-by-Side (balanced heights) */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        {/* Budget Overview */}
        <div className="animate-fade-in-up rounded-2xl border border-[#C9DDCE] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Budget Overview
            </h2>

            <Link
              href="/budgets"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#267044] hover:text-[#0B3B20]"
            >
              View All →
            </Link>
          </div>

          <div className="space-y-4">
            {categories.map((category) => {
              const percentage =
                category.limit > 0
                  ? Math.min((category.spent / category.limit) * 100, 100)
                  : 0;
              const overBudget = category.spent >= category.limit && category.limit > 0;
              const nearBudget =
                category.limit > 0 &&
                category.spent >= category.limit * 0.8 &&
                !overBudget;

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
                        "h-full rounded-full transition-all duration-500 ease-out " +
                        (overBudget
                          ? "bg-red-500"
                          : nearBudget
                            ? "bg-amber-500"
                            : "bg-[#267044]")
                      }
                      style={{ width: percentage + "%" }}
                    />
                  </div>

                  {overBudget && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      Over budget (100%+ used)
                    </p>
                  )}
                  {nearBudget && (
                    <p className="mt-1 text-xs font-medium text-amber-600">
                      Warning: 80%+ of budget used
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Expenses for Active Month */}
        <div className="animate-fade-in-up rounded-2xl border border-[#C9DDCE] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Expenses
            </h2>
            <Link
              href="/expenses"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#267044] hover:text-[#0B3B20]"
            >
              View All →
            </Link>
          </div>

          {monthExpenses.length === 0 ? (
            <p className="py-10 text-center text-sm text-gray-500">
              No expenses recorded in {activeMonth || "this month"}.
            </p>
          ) : (
            <div className="space-y-3">
              {monthExpenses.slice(0, 5).map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-[#EAF2EC] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div>
                    <p className="font-medium text-gray-900">{expense.title}</p>
                    <p className="mt-0.5 text-xs text-gray-500">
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

    </div>
  );
}
