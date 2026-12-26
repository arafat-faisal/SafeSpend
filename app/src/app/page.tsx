import Link from "next/link";
import { ArrowRight, BellRing, FileDown, Sparkles } from "lucide-react";

const features = [
  {
    Icon: BellRing,
    title: "Threshold Alerts",
    description:
      "Get instant warnings at 80% usage and alerts at 100% so you never overspend by surprise.",
  },
  {
    Icon: Sparkles,
    title: "Smart Budget Planner",
    description:
      "Enter your monthly income and let SafeSpend suggest balanced category limits automatically.",
  },
  {
    Icon: FileDown,
    title: "Monthly PDF Reports",
    description:
      "Review category breakdowns, spending projections, and export clean PDF summaries anytime.",
  },
];

const previewBars = [
  { label: "Food", spent: "৳5,200 / ৳5,000", pct: "100%", status: "104% Exceeded", bar: "bg-red-500", text: "text-red-600" },
  { label: "Shopping", spent: "৳3,600 / ৳4,000", pct: "90%", status: "90% Warning", bar: "bg-amber-500", text: "text-amber-600" },
  { label: "Transport", spent: "৳900 / ৳3,000", pct: "30%", status: "30% On track", bar: "bg-[#267044]", text: "text-[#267044]" },
];

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col justify-between bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_#E2EFE6_70%)] text-[#17211B]">
      {/* Compact Top Bar (56px) */}
      <header className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="inline-flex min-h-[44px] items-center gap-2.5 md:min-h-[38px]">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#14532D] text-base font-extrabold text-white shadow-sm">
            S
          </div>
          <span className="text-lg font-bold tracking-tight text-[#14532D]">
            SafeSpend
          </span>
        </Link>

        <Link
          href="/login"
          className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[#14532D] transition hover:bg-emerald-950/5 md:min-h-[38px]"
        >
          Sign In
        </Link>
      </header>

      {/* Split Hero (fits cleanly inside 1366x620) */}
      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 py-4 sm:px-6 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <span className="inline-block rounded-full border border-emerald-950/10 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#267044] shadow-sm">
            Proactive Personal Finance
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-emerald-950 lg:text-4xl xl:text-5xl">
            Track Every Taka.
            <br />
            Stay Ahead of Your Budget.
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 lg:text-base">
            Log daily expenses, plan smart income-based budgets, get 80% and 100%
            threshold alerts, and export clean monthly PDF reports.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/signup"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#0B3B20] hover:shadow-md active:scale-[0.98] md:min-h-[42px]"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-emerald-950/15 bg-white px-6 py-2.5 text-sm font-semibold text-[#14532D] shadow-sm transition-all duration-150 hover:bg-[#F5F9F6] active:scale-[0.98] md:min-h-[42px]"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Right Mini Dashboard Preview Card (pure Tailwind, zero JS) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="animate-fade-in-up rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-emerald-950/10 pb-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Monthly Budget
                </p>
                <p className="mt-0.5 text-2xl font-bold tabular-nums text-emerald-950">
                  ৳17,000
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold tabular-nums text-[#14532D]">
                ৳9,700 spent
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {previewBars.map((item) => (
                <div key={item.label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{item.label}</span>
                    <span className="tabular-nums text-slate-500">{item.spent}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#E8F0EA]">
                    <div
                      className={`h-full rounded-full ${item.bar}`}
                      style={{ width: item.pct }}
                    />
                  </div>
                  <p className={`mt-1 text-[11px] font-semibold ${item.text}`}>
                    {item.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 3-Feature Strip + Compact Footer */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF2EC] text-[#14532D]">
                  <Icon className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <h2 className="text-sm font-bold text-emerald-950">
                  {title}
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>

        <footer className="mt-3 text-center text-[11px] text-slate-500">
          © 2026 SafeSpend · Proactive Expense Tracker with Budget Threshold Alerts
        </footer>
      </div>
    </main>
  );
}
