"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileBarChart,
  LayoutDashboard,
  LogOut,
  Receipt,
  Wallet,
} from "lucide-react";
import { DemoDataProvider } from "@/context/DemoDataContext";
import { signOut } from "@/lib/supabase/auth";

const navItems = [
  { name: "Dashboard", href: "/dashboard", Icon: LayoutDashboard },
  { name: "Expenses", href: "/expenses", Icon: Receipt },
  { name: "Budgets", href: "/budgets", Icon: Wallet },
  { name: "Reports", href: "/reports", Icon: FileBarChart },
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
      <div className="min-h-screen bg-[#E2EFE6] text-slate-800 md:flex">

        {/* Mobile Top Bar */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between bg-[#14532D] px-4 py-2.5 text-white shadow-sm md:hidden">
          <Link href="/" className="flex min-h-[44px] items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-base font-extrabold text-[#14532D]">
              S
            </div>
            <span className="text-base font-bold tracking-tight">SafeSpend</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/25 px-3 text-xs font-semibold text-white transition hover:bg-[#0B3B20]"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </header>

        {/* Desktop Left Sidebar (compact w-56, sticky full height) */}
        <aside className="no-print hidden bg-[#14532D] px-4 py-4 text-white md:sticky md:top-0 md:flex md:h-screen md:w-56 md:shrink-0 md:flex-col">
          {/* Logo */}
          <Link href="/" className="mb-7 flex items-center gap-2.5 px-1 py-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg font-extrabold text-[#14532D]">
              S
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight">SafeSpend</h1>
              <p className="text-[11px] text-green-200">Finance Manager</p>
            </div>
          </Link>

          {/* Menu */}
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-green-200/80">
            Menu
          </p>

          <nav className="flex flex-col gap-1">
            {navItems.map(({ name, href, Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold transition md:min-h-[38px] ${
                    isActive
                      ? "bg-white text-[#14532D] shadow-sm"
                      : "text-green-100 hover:bg-[#0B3B20]"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                  {name}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="mt-auto">
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-[44px] w-full items-center gap-2.5 rounded-lg border border-white/25 px-3 py-2.5 text-left text-sm font-semibold text-white transition hover:bg-[#0B3B20] md:min-h-[38px]"
            >
              <LogOut className="h-[18px] w-[18px] shrink-0" />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 pb-24 lg:p-6 md:pb-6 print:m-0 print:p-0">
          <div className="mx-auto w-full max-w-6xl space-y-4">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Tab Bar */}
        <nav
          aria-label="Mobile navigation"
          className="no-print fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-4 border-t border-white/10 bg-[#14532D] text-white shadow-lg md:hidden"
        >
          {navItems.map(({ name, href, Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 text-[11px] font-semibold transition ${
                  isActive ? "bg-white/15 text-white" : "text-green-200 hover:text-white"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                <span>{name}</span>
              </Link>
            );
          })}
        </nav>

      </div>
    </DemoDataProvider>
  );
}
