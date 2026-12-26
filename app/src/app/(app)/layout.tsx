
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DemoDataProvider } from "@/context/DemoDataContext";
import { signOut } from "@/lib/supabase/auth";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: "▦" },
    { name: "Expenses", href: "/expenses", icon: "↗" },
    { name: "Budgets", href: "/budgets", icon: "◷" },
    { name: "Reports", href: "/reports", icon: "▤" },
  ];

  async function handleLogout() {
    await signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <DemoDataProvider>
      <div className="min-h-screen bg-[#DCEAE0] text-gray-800 md:h-screen md:overflow-hidden">

        {/* Sidebar */}
        <aside className="no-print flex w-full flex-col bg-[#14532D] px-5 py-6 text-white md:fixed md:inset-y-0 md:left-0 md:h-screen md:w-64">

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

          <nav className="flex flex-row gap-2 md:flex-col">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex flex-1 items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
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
          <div className="mt-6 md:mt-auto">
            <button
              onClick={handleLogout}
              className="w-full rounded-lg border border-green-200/40 px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-[#0B3B20]"
            >
              Logout
            </button>
          </div>

        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 md:ml-64 md:h-screen md:overflow-y-auto print:p-0">
          <div className="mx-auto w-full max-w-6xl">
            {children}
          </div>
        </main>

      </div>
    </DemoDataProvider>
  );
}
