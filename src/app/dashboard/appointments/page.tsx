"use client";

import React from "react";
import {
  Search,
  ChevronDown,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

export default function AppointmentsPage() {
  const appointments = [
    {
      id: "A001",
      doctor: "Dr. Priya Mehta",
      date: "20/01/2026",
      time: "10:00 AM",
      type: "Online",
      payment: "Paid",
      fee: "₹500",
      status: "Scheduled",
    },
    {
      id: "A002",
      doctor: "Dr. Anjali Desai",
      date: "20/01/2026",
      time: "11:00 AM",
      type: "Online",
      payment: "Free",
      fee: "₹800",
      status: "Scheduled",
    },
    {
      id: "A003",
      doctor: "Dr. Anjali Desai",
      date: "20/01/2026",
      time: "12:00 AM",
      type: "Offline",
      payment: "Paid",
      fee: "₹500",
      status: "Completed",
    },
    {
      id: "A004",
      doctor: "Dr. Priya Mehta",
      date: "20/01/2026",
      time: "12:00 PM",
      type: "Online",
      payment: "Free",
      fee: "₹0",
      status: "Scheduled",
    },
    {
      id: "A005",
      doctor: "Dr. Anjali Desai",
      date: "20/01/2026",
      time: "12:00 AM",
      type: "Offline",
      payment: "Paid",
      fee: "₹900",
      status: "Completed",
    },
    {
      id: "A006",
      doctor: "Dr. Priya Mehta",
      date: "20/01/2026",
      time: "09:00 AM",
      type: "Online",
      payment: "Free",
      fee: "₹800",
      status: "Completed",
    },
    {
      id: "A007",
      doctor: "Dr. Anjali Desai",
      date: "20/01/2026",
      time: "08:00 AM",
      type: "Offline",
      payment: "Paid",
      fee: "₹500",
      status: "Completed",
    },
    {
      id: "A008",
      doctor: "Dr. Priya Mehta",
      date: "20/01/2026",
      time: "10:00 AM",
      type: "Online",
      payment: "Paid",
      fee: "₹900",
      status: "Scheduled",
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-start mb-2">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Appointments
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            View and manage all appointments
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Total Appointments
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">5</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">Online</div>
          <div className="text-2xl font-semibold text-[#2E665F]">3</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">Offline</div>
          <div className="text-2xl font-semibold text-[#2E665F]">2</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Scheduled
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">3</div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex justify-end gap-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search"
            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none w-[200px]"
          />
        </div>

        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors cursor-pointer">
          <Calendar size={14} /> Date
        </button>

        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors cursor-pointer">
          Departments <ChevronDown size={14} />
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl p-6 mt-6">
        <div className="grid grid-cols-[1.2fr_1.6fr_1.2fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] rounded-xl text-sm font-semibold text-slate-700">
          <div>Appointment ID</div>
          <div>Doctor</div>
          <div>Date</div>
          <div>Time</div>
          <div>Type</div>
          <div>Payment</div>
          <div>Fee</div>
          <div>Status</div>
          <div className="text-center">Action</div>
        </div>

        <div className="divide-y divide-slate-100">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="grid grid-cols-[1.2fr_1.6fr_1.2fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-5 items-center text-sm text-slate-600"
            >
              <div className="text-slate-900">{apt.id}</div>
              <div className="font-medium text-slate-900">{apt.doctor}</div>
              <div>{apt.date}</div>
              <div>{apt.time}</div>
              <div>{apt.type}</div>
              <div>{apt.payment}</div>
              <div>{apt.fee}</div>
              <div className="text-slate-600">{apt.status}</div>
              <div className="flex justify-center gap-3">
                <Link
                  href={`/dashboard/appointments/${apt.id}`}
                  className="px-6 py-2 bg-gradient-to-r from-[#2E665F] to-[#397B73] text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity shadow-sm cursor-pointer w-24 flex items-center justify-center"
                >
                  View
                </Link>
              </div>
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
