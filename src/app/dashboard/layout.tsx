"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Users,
  ShieldPlus,
  CalendarDays,
  Bell,
  Wallet,
  Bot,
  ChevronLeft,
} from "lucide-react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sidebarItems = [
  { name: "Dashboard", icon: LayoutGrid, href: "/dashboard" },
  { name: "Users", icon: Users, href: "/dashboard/users" },
  { name: "Doctors", icon: ShieldPlus, href: "/dashboard/doctors" },
  { name: "Appointments", icon: CalendarDays, href: "/dashboard/appointments" },
  { name: "Notifications", icon: Bell, href: "/dashboard/notifications" },
  { name: "Revenue", icon: Wallet, href: "/dashboard/revenue" },
  { name: "AI Management", icon: Bot, href: "/dashboard/ai-management" },
  { name: "Roles", icon: Users, href: "/dashboard/roles" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className={`flex min-h-screen bg-slate-50 ${poppins.className}`}>
      <aside className="w-[250px] bg-white p-6 flex flex-col border-r border-slate-200 fixed h-screen left-0 top-0 overflow-y-auto z-10">
        <div className="flex flex-col items-center mb-10">
          {/* Placeholder for Logo - In a real app, use <Image /> */}
          <div className="text-amber-600 mb-2">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M19 14c1.49-1.28 3.6-2.33 3.6-4.7 0-3-3.13-5-7.03-5-2.06 0-3.8 1.1-5.57 2.1-1.77-1-3.5-2.1-5.57-2.1C8.13 4.3 5 6.4 5 9.3c0 2.37 2.1 3.42 3.6 4.7"
                color="#2E665F"
              />
              <path d="M12 21s-6.5-4-10-9" stroke="#d97706" />
              <path d="M12 21s6.5-4 10-9" stroke="#d97706" />
            </svg>
          </div>
          <span className="font-semibold text-[#2E665F] text-lg">
            AYUS SETU
          </span>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {sidebarItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#2E665F] to-[#397B73] text-white shadow-md shadow-[#2E665F]/20"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          href="/dashboard/profile"
          className="flex items-center gap-3 pt-4 border-t border-slate-200 mt-auto cursor-pointer hover:bg-slate-50 transition-colors rounded-lg p-2"
        >
          <div className="w-9 h-9 bg-[#2E665F] text-white flex items-center justify-center rounded-md font-semibold shrink-0">
            J
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-500">Welcome 👋</span>
            <span className="font-semibold text-sm text-slate-700">John</span>
          </div>
          <div className="ml-auto text-slate-400">
            <ChevronLeft size={16} className="rotate-180" />
          </div>
        </Link>
      </aside>

      <main className="flex-1 ml-[250px] p-8">
        <div className="max-w-7xl mx-auto w-full">{children}</div>
      </main>
    </div>
  );
}
