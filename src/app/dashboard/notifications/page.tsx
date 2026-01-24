"use client";

import React from "react";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Scheduled",
      recipients: "-",
    },
    {
      id: 2,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Scheduled",
      recipients: "2456",
    },
    {
      id: 3,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Sent Now",
      recipients: "-",
    },
    {
      id: 4,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Scheduled",
      recipients: "142",
    },
    {
      id: 5,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Sent Now",
      recipients: "-",
    },
    {
      id: 6,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Scheduled",
      recipients: "-",
    },
    {
      id: 7,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Scheduled",
      recipients: "-",
    },
    {
      id: 8,
      title: "Platform mai...",
      type: "System Alert",
      audience: "All Users",
      date: "24/01/2026, 18:00:00",
      status: "Scheduled",
      recipients: "-",
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Push Notifications
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Create and manage push notifications
          </p>
        </div>
        <Link
          href="/dashboard/notifications/create"
          className="flex items-center gap-2 px-6 py-2 bg-[#3D8176] text-white rounded-lg text-sm font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer"
        >
          <Plus size={18} /> Create New
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8 w-2/3">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Total Sent
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">2</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Scheduled
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">2</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">Draft</div>
          <div className="text-2xl font-semibold text-[#2E665F]">0</div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl p-6 mt-6">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1.5fr_1fr_0.8fr] gap-4 px-6 py-4 bg-[#F5F5F5] rounded-xl text-sm font-semibold text-slate-700">
          <div>Title</div>
          <div>Type</div>
          <div>Target Audience</div>
          <div>Scheduled Date</div>
          <div>Status</div>
          <div className="text-center">Recipients</div>
        </div>

        <div className="divide-y divide-slate-100">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="grid grid-cols-[1.5fr_1fr_1fr_1.5fr_1fr_0.8fr] gap-4 px-6 py-5 items-center text-sm text-slate-600"
            >
              <div className="font-semibold text-slate-600">{notif.title}</div>
              <div>{notif.type}</div>
              <div>{notif.audience}</div>
              <div>{notif.date}</div>
              <div className="text-slate-600">{notif.status}</div>
              <div className="text-center">{notif.recipients}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6 text-sm text-slate-500">
        <div>Showing 01 of 10</div>
        <div className="flex gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#3D8176] text-white hover:bg-[#2E665F] transition-colors cursor-pointer">
            <ChevronLeft size={16} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#3D8176] text-white hover:bg-[#2E665F] transition-colors cursor-pointer">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
