
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/supabase/auth";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSignup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");

    setError("");
    setNotice("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    const { data, error: authError } = await signUp(email, password, name);
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    // If Supabase Confirm-Email is ON, user is created without an active session
    if (data.user && !data.session) {
      setNotice("Account created! Please check your email to confirm your account before signing in.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-dvh items-center justify-center overflow-y-auto bg-[#E0ECE3] px-3 py-3 sm:px-5 sm:py-4 lg:h-dvh lg:min-h-0 lg:overflow-hidden">

      {/* Main Card (compact max-w-4xl fits inside 620px laptop height) */}
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-xl lg:grid-cols-[1.1fr_0.9fr]">

        {/* LEFT WELCOME SECTION (hidden on mobile so form stays above the fold) */}
        <section className="relative hidden flex-col justify-center overflow-hidden bg-gradient-to-br from-[#14532D] via-[#1C653C] to-[#267044] px-7 py-7 text-white sm:px-12 lg:flex lg:min-h-0 lg:px-12 lg:py-5 xl:px-16">

          {/* Decorative Shapes */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5" />

          <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border-[45px] border-white/5" />

          <div className="pointer-events-none absolute right-12 top-8 grid grid-cols-4 gap-3 opacity-30">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-white" />
            ))}
          </div>

          <span className="pointer-events-none absolute left-1/2 top-8 text-5xl font-light text-white/50">
            +
          </span>

          <span className="pointer-events-none absolute bottom-16 right-12 text-5xl font-light text-white/50">
            +
          </span>

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* Logo */}
            <Link href="/" className="mb-6 inline-flex items-center gap-3 lg:mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl font-bold text-[#14532D] shadow-lg">
                S
              </div>

              <span className="text-xl font-bold tracking-tight">
                SafeSpend
              </span>
            </Link>

            {/* Welcome Text */}
            <div className="max-w-lg">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8DCC3]">
                Start your financial journey
              </p>

              <h1 className="text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                Welcome to
                <br />
                SafeSpend!
              </h1>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/80 sm:text-base">
                Take control of your money, build better spending habits,
                and make smarter financial decisions every day.
              </p>
            </div>

            {/* Finance Preview */}
            <div className="mt-6 max-w-sm rounded-2xl border border-white/20 bg-white/10 p-4 shadow-xl backdrop-blur-sm lg:mt-5">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/70">
                    Monthly budget
                  </p>

                  <h3 className="mt-1 text-xl font-bold">
                    ৳2,500
                  </h3>
                </div>

                <span className="rounded-full bg-[#B8DCC3]/20 px-3 py-1.5 text-xs font-medium text-[#D5F1DC]">
                  On track
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-white/70">
                  Amount spent
                </span>

                <span className="font-semibold">
                  ৳1,250
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-1/2 rounded-full bg-[#B8DCC3]" />
              </div>

              <p className="mt-2 text-xs text-white/70">
                You&apos;re doing great! Keep saving.
              </p>
            </div>

          </div>

          {/* Footer */}
          <p className="relative z-10 mt-6 text-xs text-white/60 lg:mt-5">
            Spend smarter. Save better. Live better.
          </p>

        </section>

        {/* RIGHT SIGNUP SECTION */}
        <section className="flex items-center justify-center bg-white p-6 lg:p-7">

          <div className="w-full max-w-md">

            {/* Compact Mobile Logo Header */}
            <Link href="/" className="mb-5 inline-flex min-h-[44px] items-center gap-2.5 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-lg font-bold text-white shadow-sm">
                S
              </div>
              <span className="text-xl font-bold tracking-tight text-[#14532D]">
                SafeSpend
              </span>
            </Link>

            {/* Form Heading */}
            <div className="mb-5">
              <p className="mb-1.5 text-xs font-semibold text-[#267044]">
                GET STARTED FOR FREE
              </p>

              <h2 className="text-2xl font-bold text-[#17211B] sm:text-3xl">
                Create Account
              </h2>

              <p className="mt-1.5 text-sm text-gray-500">
                Create an account to start managing your finances.
              </p>
            </div>

            {/* Signup Form */}
            <form onSubmit={handleSignup} className="space-y-3">

              {/* Full Name */}
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="min-h-[44px] w-full rounded-xl border border-[#D7E3DA] bg-[#F8FBF9] px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#267044] focus:ring-2 focus:ring-[#267044]/10"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="min-h-[44px] w-full rounded-xl border border-[#D7E3DA] bg-[#F8FBF9] px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#267044] focus:ring-2 focus:ring-[#267044]/10"
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    required
                    className="min-h-[44px] w-full rounded-xl border border-[#D7E3DA] bg-[#F8FBF9] px-4 py-2.5 pr-16 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#267044] focus:ring-2 focus:ring-[#267044]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-1 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center text-xs font-semibold text-[#267044] hover:text-[#14532D]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    required
                    className="min-h-[44px] w-full rounded-xl border border-[#D7E3DA] bg-[#F8FBF9] px-4 py-2.5 pr-16 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#267044] focus:ring-2 focus:ring-[#267044]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-1 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center text-xs font-semibold text-[#267044] hover:text-[#14532D]"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Success Notice (when email confirmation is enabled) */}
              {notice && (
                <p className="rounded-lg bg-emerald-50 px-3 py-2.5 text-xs font-medium text-[#14532D]">
                  {notice}
                </p>
              )}

              {/* Error Message */}
              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-1 min-h-[44px] w-full rounded-xl bg-gradient-to-r from-[#14532D] to-[#267044] py-3 text-sm font-semibold text-white shadow-md transition hover:from-[#0B3B20] hover:to-[#14532D] hover:shadow-lg active:scale-[0.99] disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            {/* Login Link */}
            <p className="mt-5 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center font-semibold text-[#267044] hover:text-[#14532D] hover:underline"
              >
                Sign In
              </Link>
            </p>

            {/* Footer */}
            <p className="mt-5 text-center text-xs text-gray-400">
              © 2026 SafeSpend. All rights reserved.
            </p>

          </div>
        </section>

      </div>
    </main>
  );
}
