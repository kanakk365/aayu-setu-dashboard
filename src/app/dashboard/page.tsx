"use client";

import React from "react";
import {
  Users,
  Stethoscope,
  Calendar,
  BadgeIndianRupee,
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  ChevronDown,
} from "lucide-react";

export default function DashboardPage() {
  const [isDoctorsExpanded, setIsDoctorsExpanded] = React.useState(false);

  return (
    <div>
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <div className="flex gap-2 bg-white p-1 rounded-lg">
          <button className="px-4 py-2 rounded-md text-sm font-medium transition-all bg-gradient-to-r from-[#2E665F] to-[#397B73] text-white">
            All Time
          </button>
          <button className="px-4 py-2 rounded-md text-sm font-medium transition-all text-slate-500 hover:text-slate-700 bg-transparent">
            Today
          </button>
          <button className="px-4 py-2 rounded-md text-sm font-medium transition-all bg-white border border-slate-200 text-slate-500 hover:bg-slate-50">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              Custom date
            </div>
          </button>
        </div>
      </div>

      {/* Overview Metrics */}
      <h2 className="text-lg font-semibold text-slate-900 mb-4">
        Overview Metrics
      </h2>
      <div className="grid grid-cols-5 gap-4 mb-8">
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Users size={16} /> Total Users
          </div>
          <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
            1,250
            <span className="text-[0.65rem] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
              ↗ 28.4%
            </span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Stethoscope size={16} /> Total Doctors
          </div>
          <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
            4
            <span className="text-[0.65rem] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
              ↘ 12.6%
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Calendar size={16} /> Total Appointments
          </div>
          <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
            5
            <span className="text-[0.65rem] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
              ↗ 3.1%
            </span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <BadgeIndianRupee size={16} /> Revenue
          </div>
          <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
            ₹1.4K
            <span className="text-[0.65rem] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
              ↗ 11.3%
            </span>
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <FileText size={16} /> Total AI Generated reports
          </div>
          <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
            34
            <span className="text-[0.65rem] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
              ↗ 11.3%
            </span>
          </div>
        </div>
      </div>

      {/* Doctors By Department Section */}
      <div
        className={`rounded-xl px-6 py-4 mb-8 transition-colors duration-500 ${
          isDoctorsExpanded
            ? "bg-[#EFF6F5]"
            : "bg-gradient-to-r from-[#2E665F] to-[#397B73] text-white"
        }`}
      >
        <div className="flex justify-between items-center">
          <span
            className={`${isDoctorsExpanded ? "text-slate-900" : "text-white"} font-semibold text-base transition-colors duration-500`}
          >
            Doctors By department
          </span>
          <button
            onClick={() => setIsDoctorsExpanded(!isDoctorsExpanded)}
            className={`flex items-center gap-1 px-4 py-1.5 rounded-lg text-sm cursor-pointer transition-all duration-300 ${
              isDoctorsExpanded
                ? "bg-[#2E665F] text-white hover:bg-[#25524c]"
                : "bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
            }`}
          >
            {isDoctorsExpanded ? "Show less" : "Show more"}
            <ChevronDown
              className={`transition-transform duration-500 ${isDoctorsExpanded ? "rotate-180" : ""}`}
              size={14}
            />
          </button>
        </div>

        <div
          className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${isDoctorsExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-4 gap-4 mt-6">
              {/* Cardiology */}
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-xs text-slate-500 mb-2">Cardiology</div>
                <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
                  22
                  <span className="text-[0.65rem] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
                    ↗ 28.4%
                  </span>
                </div>
              </div>

              {/* Orthopedics */}
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-xs text-slate-500 mb-2">Orthopedics</div>
                <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
                  15
                  <span className="text-[0.65rem] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
                    ↘ 12.6%
                  </span>
                </div>
              </div>

              {/* Neurology */}
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-xs text-slate-500 mb-2">Neurology</div>
                <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
                  5
                  <span className="text-[0.65rem] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
                    ↗ 3.1%
                  </span>
                </div>
              </div>

              {/* Psychiatrist */}
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-xs text-slate-500 mb-2">Psychiatrist</div>
                <div className="text-2xl font-semibold text-slate-900 flex items-baseline gap-2">
                  5
                  <span className="text-[0.65rem] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-semibold flex items-center">
                    ↗ 11.3%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Doctor Status */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Doctor status</h2>
        <div className="flex gap-2 bg-white p-1 rounded-lg">
          <button className="px-4 py-2 rounded-md text-sm font-medium transition-all bg-gradient-to-r from-[#2E665F] to-[#397B73] text-white">
            All Time
          </button>
          <button className="px-4 py-2 rounded-md text-sm font-medium transition-all text-slate-500 hover:text-slate-700 bg-transparent">
            Today
          </button>
          <button className="px-4 py-2 rounded-md text-sm font-medium transition-all bg-white border border-slate-200 text-slate-500 hover:bg-slate-50">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              Custom date
            </div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <CheckCircle2 size={16} /> Approved
          </div>
          <div className="text-2xl font-semibold text-slate-900">3</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Clock size={16} /> Pending
          </div>
          <div className="text-2xl font-semibold text-slate-900">1</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <XCircle size={16} /> Rejected
          </div>
          <div className="text-2xl font-semibold text-slate-900">0</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <AlertCircle size={16} /> Suspended
          </div>
          <div className="text-2xl font-semibold text-slate-900">1</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Calendar size={16} /> Free Appointment
          </div>
          <div className="text-2xl font-semibold text-slate-900">1</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <FileText size={16} /> AI Reports Generated
          </div>
          <div className="text-2xl font-semibold text-slate-900">1</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-4">
        {/* Chart 1 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="mb-6 text-sm font-semibold text-slate-700">
            Appointment Type Breakdown
          </div>
          <div className="flex items-center justify-around">
            <div
              className="w-[140px] h-[140px] rounded-full relative flex items-center justify-center"
              style={{
                background: "conic-gradient(#397B73 0% 55%, #000000 55% 100%)",
              }}
            >
              <span
                className="text-white text-xs absolute z-10"
                style={{ top: "30%", right: "20%" }}
              >
                32%
              </span>
              <span
                className="text-white text-xs absolute z-10"
                style={{ bottom: "30%", left: "30%" }}
              >
                55%
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-3 h-3 rounded-full bg-[#397B73]"></div>
                Paid
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-3 h-3 rounded-full bg-black"></div>
                Free
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="mb-6 text-sm font-semibold text-slate-700">
            Appointment Type Breakdown
          </div>
          <div className="flex items-center justify-around">
            <div
              className="w-[140px] h-[140px] rounded-full relative flex items-center justify-center"
              style={{
                background: "conic-gradient(#397B73 0% 78%, #000000 78% 100%)",
              }}
            >
              <span
                className="text-white text-xs absolute z-10"
                style={{ top: "30%", right: "25%" }}
              >
                22%
              </span>
              <span
                className="text-white text-xs absolute z-10"
                style={{ bottom: "30%", left: "30%" }}
              >
                88%
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-3 h-3 rounded-full bg-[#397B73]"></div>
                Voice Call
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-3 h-3 rounded-full bg-black"></div>
                Video Call
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
