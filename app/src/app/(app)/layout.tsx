
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DemoDataProvider } from "@/context/DemoDataContext";
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();


  const navItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Expenses", href: "/expenses" },
    { name: "Budgets", href: "/budgets" },
  ];

  function handleLogout() {
    window.location.href = "/login";
  }

  return (
    <DemoDataProvider>
    <div className="min-h-screen bg-[#07111f] text-slate-100">

      {/* Header */}
      <header className="border-b border-slate-700/60 bg-[#0b1728]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

          {/* Brand */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 text-xl font-extrabold text-[#07111f] shadow-lg shadow-emerald-500/20">
              S
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                Safe<span className="text-emerald-400">Spend</span>
              </h1>

              <p className="text-xs text-slate-400">
                Personal Finance Manager
              </p>
            </div>
          </Link>

          {/* Navigation and Logout */}
          <div className="flex flex-wrap items-center gap-2">

            <nav
              aria-label="Main navigation"
              className="flex flex-1 flex-wrap items-center gap-1 rounded-lg border border-slate-700/60 bg-[#07111f] p-1"
            >
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/");

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? "bg-emerald-500 text-[#07111f]"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="rounded-lg border border-red-400/30 px-3 py-2 text-sm font-semibold text-red-400 transition hover:border-red-400 hover:bg-red-500/10"
            >
              Logout
            </button>

          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
        {children}
      </main>

    </div>
    </DemoDataProvider>
  );
}
