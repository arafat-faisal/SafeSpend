"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DemoDataProvider } from "@/context/DemoDataContext";
import { signOut } from "@/lib/supabase/auth";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: "▦" },
  { name: "Expenses", href: "/expenses", icon: "↗" },
  { name: "Budgets", href: "/budgets", icon: "◷" },
  { name: "Reports", href: "/reports", icon: "▤" },
];

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <DemoDataProvider>
      <div className="min-h-screen bg-[#DCEAE0] text-gray-800 md:flex">

        {/* Mobile Top Bar (compact, no overflow) */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between bg-[#14532D] px-4 py-3 text-white shadow-sm md:hidden">
          <Link href="/" className="flex min-h-[44px] items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg font-extrabold text-[#14532D]">
              S
            </div>
            <span className="text-lg font-bold tracking-tight">SafeSpend</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[44px] rounded-lg border border-green-200/40 px-3.5 text-xs font-semibold text-white transition hover:bg-[#0B3B20]"
          >
            Logout
          </button>
        </header>

        {/* Desktop Left Sidebar */}
        <aside className="no-print hidden bg-[#14532D] px-5 py-6 text-white md:fixed md:inset-y-0 md:left-0 md:flex md:h-screen md:w-64 md:flex-col">
          {/* Logo */}
          <Link href="/" className="mb-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl font-extrabold text-[#14532D]">
              S
            </div>
            <div>
              <h1 className="text-xl font-bold">SafeSpend</h1>
              <p className="text-xs text-green-200">
                Personal Finance Manager
              </p>
            </div>
          </Link>

          {/* Menu */}
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-green-200">
            Menu
          </p>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[44px] items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-white text-[#14532D]"
                      : "text-green-100 hover:bg-[#0B3B20]"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="mt-auto">
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[44px] w-full rounded-lg border border-green-200/40 px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-[#0B3B20]"
            >
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 pb-24 pt-5 sm:px-6 md:ml-64 md:px-8 md:pb-8 md:pt-6 print:m-0 print:p-0">
          <div className="mx-auto w-full max-w-6xl">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Tab Bar (fixed 4-icon navigation, zero overflow) */}
        <nav
          aria-label="Mobile navigation"
          className="no-print fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-4 border-t border-white/10 bg-[#14532D] text-white shadow-lg md:hidden"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition ${
                  isActive ? "bg-white/15 text-white" : "text-green-200 hover:text-white"
                }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

      </div>
    </DemoDataProvider>
  );
}
