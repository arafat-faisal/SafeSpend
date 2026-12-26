import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-6 text-center">

      <h1 className="text-5xl font-bold text-white mb-4">
        SafeSpend
      </h1>

      <p className="text-lg text-slate-300 max-w-xl mb-8">
        Proactive Expense Tracker with Budget Threshold Alerts.
        Track your expenses, manage your budgets, and stay in control
        of your spending.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/signup"
          className="rounded-lg bg-emerald-500 px-8 py-3 font-semibold text-slate-950 hover:bg-emerald-400 transition"
        >
          Get Started
        </Link>

        <Link
          href="/login"
          className="rounded-lg border border-emerald-500/40 px-8 py-3 font-semibold text-emerald-400 hover:bg-emerald-500/10 transition"
        >
          Log In
        </Link>
      </div>

    </main>
  );
}
