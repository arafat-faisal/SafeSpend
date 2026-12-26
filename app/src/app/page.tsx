import Link from "next/link";

const features = [
  {
    icon: "◷",
    title: "Threshold Alerts",
    description:
      "Get instant warnings at 80% usage and alerts at 100% so you never overspend by surprise.",
  },
  {
    icon: "✦",
    title: "Smart Budget Planner",
    description:
      "Enter your monthly income and let SafeSpend suggest balanced category budgets automatically.",
  },
  {
    icon: "▤",
    title: "Monthly PDF Reports",
    description:
      "Review category breakdowns, spending projections, and export clean PDF summaries anytime.",
  },
];

export default function Home() {
  return (
    <main className="min-h-dvh bg-[#E0ECE3] text-[#17211B]">
      {/* Simple Top Bar */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="inline-flex min-h-[44px] items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-lg font-extrabold text-white shadow-sm">
            S
          </div>
          <span className="text-xl font-bold tracking-tight text-[#14532D]">
            SafeSpend
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="inline-flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold text-[#14532D] transition hover:bg-white/70"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#14532D] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B3B20]"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-10 text-center sm:px-8 sm:pt-16">
        <span className="inline-block rounded-full border border-[#C9DDCE] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#267044]">
          Proactive Personal Finance
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-[#14532D] sm:text-5xl lg:text-6xl">
          Track Every Taka.
          <br />
          Stay Ahead of Your Budget.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-700 sm:text-lg">
          SafeSpend helps you log daily expenses, plan smart income-based budgets,
          get proactive 80% and 100% threshold alerts, and download monthly PDF reports.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex min-h-[48px] items-center rounded-xl bg-gradient-to-r from-[#14532D] to-[#267044] px-8 py-3 text-base font-semibold text-white shadow-md transition-all duration-150 hover:from-[#0B3B20] hover:to-[#14532D] hover:shadow-lg active:scale-[0.98]"
          >
            Get Started Free
          </Link>

          <Link
            href="/login"
            className="inline-flex min-h-[48px] items-center rounded-xl border border-[#C9DDCE] bg-white px-8 py-3 text-base font-semibold text-[#14532D] shadow-sm transition hover:bg-[#F5F9F6]"
          >
            Sign In
          </Link>
        </div>

        {/* 3 Feature Cards */}
        <div className="mt-14 grid gap-5 text-left md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="animate-fade-in-up rounded-2xl border border-[#C9DDCE] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EC] text-xl font-bold text-[#14532D]">
                {feature.icon}
              </div>
              <h2 className="mt-4 text-lg font-bold text-gray-900">
                {feature.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="pb-8 text-center text-xs text-gray-500">
        © 2026 SafeSpend. Proactive Expense Tracker with Budget Threshold Alerts.
      </footer>
    </main>
  );
}
