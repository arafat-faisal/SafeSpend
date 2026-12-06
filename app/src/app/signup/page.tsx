
"use client";

import Link from "next/link";
import { useState } from "react";
// Faisal - Adding Supabase client and router for handling signup
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Faisal - using Supabase client and router for handling signup
  const router = useRouter();
  const supabase = createClient();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  async function handleSignup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const confirmPassword = String(formData.get("confirmPassword"));

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/login");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050B18] text-white">

      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 animate-pulse rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 animate-pulse rounded-full bg-teal-500/10 blur-[120px] [animation-delay:1s]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-10 lg:grid-cols-2 lg:px-12">

        {/* LEFT PANEL */}
        <section className="flex flex-col justify-center">

          {/* Logo */}
          <Link href="/" className="mb-12 inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-xl font-bold text-slate-950 shadow-lg shadow-emerald-500/20">
              S
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Safe<span className="text-emerald-400">Spend</span>
            </span>
          </Link>

          <div className="max-w-lg">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Take control of your finances
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Your money.
              <br />
              Your goals.
              <br />
              <span className="text-emerald-400">
                Your control.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
              Make smarter financial decisions, keep track of your spending,
              and stay one step ahead of your budget.
            </p>
          </div>

          {/* Decorative finance dashboard */}
          <div className="relative mt-12 max-w-md">

            <div className="absolute -inset-4 rounded-3xl bg-emerald-500/10 blur-2xl" />

            <div className="relative rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Monthly budget
                  </p>
                  <p className="mt-1 text-2xl font-bold text-white">
                    ৳2,500
                  </p>
                </div>

                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  On track
                </span>
              </div>

              <div className="mt-7 flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Amount spent
                  </p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    ৳1,250
                  </p>
                </div>

                <p className="text-sm font-medium text-emerald-400">
                  50% used
                </p>
              </div>

              {/* Progress bar */}
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">
                <div className="h-full w-1/2 rounded-full bg-emerald-400" />
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-400/10 bg-emerald-400/5 p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-lg text-emerald-400">
                  ✓
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    You're doing great!
                  </p>
                  <p className="text-xs text-slate-400">
                    Keep your spending within your budget.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <p className="mt-8 text-xs text-slate-500">
            Spend smarter. Save better. Live better.
          </p>
        </section>

        {/* RIGHT PANEL - SIGNUP FORM */}
        <section className="flex items-center justify-center">

          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/90 p-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9">

            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold text-emerald-400">
                GET STARTED FOR FREE
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-white">
                Create your account
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Join SafeSpend and take charge of your money.
              </p>
            </div>

            <form onSubmit={handleSignup} className="space-y-5">

              {/* Name */}
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/10"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/10"
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3.5 pr-16 text-white outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-slate-300">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3.5 pr-16 text-white outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Create Account */}
              {error && (
                <p className="text-sm text-red-400">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-emerald-400 py-3.5 font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>

            </form>

            {/* Login link */}
            <p className="mt-7 text-center text-sm text-slate-400">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                Log in
              </Link>
            </p>

          </div>
        </section>

      </div>
    </main>
  );
}
