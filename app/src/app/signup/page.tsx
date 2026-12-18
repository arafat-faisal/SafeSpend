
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
    <main className="relative min-h-screen bg-slate-950 text-white">

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/50 via-slate-950 to-teal-950/40" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />

      {/* Main Layout */}
      <div className="relative mx-auto grid min-h-screen max-w-[1400px] items-center gap-10 px-6 py-6 lg:grid-cols-2 lg:gap-24 lg:px-12 lg:py-5">

        {/* Left Section */}
        <section className="flex flex-col justify-center">

          {/* Logo */}
          <Link href="/" className="mb-7 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400 text-2xl font-bold text-slate-950">
              S
            </div>

            <span className="text-3xl font-bold">
              Safe<span className="text-emerald-400">Spend</span>
            </span>
          </Link>

          {/* Main Heading */}
          <div className="max-w-xl">
            <p className="mb-4 text-base font-semibold uppercase tracking-widest text-emerald-400">
              Take control of your finances
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Your money.
              <br />
              Your goals.
              <br />
              <span className="text-emerald-400">
                Your control.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-lg leading-7 text-slate-300">
              Make smarter financial decisions, keep track of your spending,
              and stay one step ahead of your budget.
            </p>
          </div>

          {/* Budget Preview */}
          <div className="mt-7 max-w-lg rounded-2xl border border-slate-700 bg-slate-900/90 p-5 shadow-xl">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-base text-slate-400">
                  Monthly budget
                </p>

                <p className="mt-1 text-3xl font-bold">
                  ৳2,500
                </p>
              </div>

              <span className="rounded-full bg-emerald-400/10 px-4 py-2 text-sm text-emerald-400">
                On track
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-base text-slate-400">
                  Amount spent
                </p>

                <p className="mt-1 text-2xl font-semibold">
                  ৳1,250
                </p>
              </div>

              <p className="text-base text-emerald-400">
                50% used
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-2 rounded-full bg-slate-700">
              <div className="h-2 w-1/2 rounded-full bg-emerald-400" />
            </div>

            {/* Budget Message */}
            <div className="mt-5 rounded-xl border border-emerald-400/10 bg-emerald-400/5 p-3">
              <p className="text-lg font-medium">
                ✓ You're doing great!
              </p>

              <p className="mt-1 text-base text-slate-400">
                Keep your spending within your budget.
              </p>
            </div>

          </div>

          <p className="mt-5 text-base text-slate-500">
            Spend smarter. Save better. Live better.
          </p>

        </section>

        {/* Right Section - Signup Form */}
        <section className="flex items-center justify-center">

          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900/95 p-7 shadow-2xl sm:p-8">

            {/* Form Heading */}
            <div className="mb-6">
              <p className="mb-3 text-base font-semibold text-emerald-400">
                GET STARTED FOR FREE
              </p>

              <h2 className="text-3xl font-bold">
                Create your account
              </h2>

              <p className="mt-2 text-base text-slate-400">
                Join SafeSpend and take charge of your money.
              </p>
            </div>

            <form onSubmit={handleSignup} className="space-y-5">

              {/* Full Name */}
              <div>
                <label htmlFor="name" className="mb-2 block text-base">
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base outline-none placeholder:text-slate-500 focus:border-emerald-400"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-2 block text-base">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base outline-none placeholder:text-slate-500 focus:border-emerald-400"
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-2 block text-base">
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 pr-20 text-base outline-none placeholder:text-slate-500 focus:border-emerald-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-base text-emerald-400"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="mb-2 block text-base">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 pr-20 text-base outline-none placeholder:text-slate-500 focus:border-emerald-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-base text-emerald-400"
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

            {/* Login Link */}
            <p className="mt-6 text-center text-base text-slate-400">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-emerald-400 hover:underline"
              >
                Log In
              </Link>
            </p>

          </div>
        </section>

      </div>
    </main>
  );
}
