"use client";

import React from "react";
import { Calendar, ChevronDown, ArrowUpDown } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function RevenuePage() {
  const pieData1 = [
    { name: "Paid", value: 32, color: "#2E665F" },
    { name: "Free", value: 68, color: "#000000" },
  ];

  const pieData2 = [
    { name: "Voice Call", value: 88, color: "#2E665F" },
    { name: "Video Call", value: 22, color: "#000000" },
  ];

  const pieData3 = [
    { name: "Online", value: 60, color: "#2E665F" },
    { name: "Offline", value: 55, color: "#000000" },
  ];

  const pieData4 = [
    { name: "Pending", value: 66, color: "#2E665F" },
    { name: "Completed", value: 54, color: "#000000" },
  ];

  const doctorRevenueData = [
    {
      rank: "#1",
      name: "Dr. Priya Mehta",
      total: "₹185,000",
      online: "₹95,000",
      offline: "₹90,000",
      appointments: 342,
      avg: "₹541",
    },
    {
      rank: "#2",
      name: "Dr. Vikram Malhotra",
      total: "₹145,000",
      online: "₹78,000",
      offline: "₹67,000",
      appointments: 256,
      avg: "₹566",
    },
    {
      rank: "#3",
      name: "Dr. Anjali Desai",
      total: "₹112,000",
      online: "₹65,000",
      offline: "₹47,000",
      appointments: 198,
      avg: "₹566",
    },
  ];

  const barData = [
    { name: "DR. PRIYA MEHTA", online: 22000, offline: 20000 },
    { name: "DR. VIKRAM MALHOTRA", online: 12000, offline: 30000 },
    { name: "DR. ANJALI DESAI", online: 27000, offline: 23000 },
  ];

  return (
    <div>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Revenue Analytics
          </h1>
          <p className="text-slate-500 text-sm mt-1 italic">
            Track and analyze revenue from appointments
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
          <Calendar size={14} /> Date
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8 w-2/3">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Total Revenue
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">₹1,40k</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Online Appointments
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">₹50k</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Offline Appointments
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">₹90k</div>
        </div>
      </div>

      {/* Appointment Distribution */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-base font-semibold text-slate-900">
          Appointment Distribution
        </h2>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            <Calendar size={14} /> Date
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            <ArrowUpDown size={14} /> Sort By
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            Departments <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Pie 1 */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-800 mb-6">
            Appointment Type Breakdown
          </h3>
          <div className="flex items-center justify-center gap-8">
            <div className="relative w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData1}
                    innerRadius={0}
                    outerRadius={80}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData1.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              {/* Custom Labels overlay */}
              <div className="absolute top-[25%] left-[25%] text-xs text-white font-medium">
                32%
              </div>
              <div className="absolute bottom-[25%] right-[25%] text-xs text-white font-medium">
                55%
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#2E665F]"></div>
                <span className="text-xs text-slate-600">Paid</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-black"></div>
                <span className="text-xs text-slate-600">Free</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pie 2 */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-800 mb-6">
            Appointment Type Breakdown
          </h3>
          <div className="flex items-center justify-center gap-8">
            <div className="relative w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData2}
                    innerRadius={0}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="white"
                    strokeWidth={2}
                  >
                    {pieData2.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-[30%] left-[30%] text-xs text-white font-medium">
                22%
              </div>
              <div className="absolute bottom-[20%] right-[30%] text-xs text-white font-medium">
                88%
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#2E665F]"></div>
                <span className="text-xs text-slate-600">Voice Call</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-black"></div>
                <span className="text-xs text-slate-600">Video Call</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pie 3: Online vs Offline */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-800 mb-6">
            Online vs Offline Appointments
          </h3>
          <div className="flex items-center justify-center gap-8">
            <div className="relative w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData3}
                    innerRadius={0}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="white"
                    strokeWidth={2}
                  >
                    {pieData3.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-[30%] left-[20%] text-xs text-white font-medium">
                60%
              </div>
              <div className="absolute bottom-[30%] right-[20%] text-xs text-white font-medium">
                55%
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#2E665F]"></div>
                <span className="text-xs text-slate-600">Online</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-black"></div>
                <span className="text-xs text-slate-600">Offline</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pie 4: Pending vs Completed */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-800 mb-6">
            Pending vs Completed Appointments
          </h3>
          <div className="flex items-center justify-center gap-8">
            <div className="relative w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData4}
                    innerRadius={0}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="white"
                    strokeWidth={2}
                  >
                    {pieData4.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-[30%] left-[20%] text-xs text-white font-medium">
                66%
              </div>
              <div className="absolute bottom-[30%] right-[20%] text-xs text-white font-medium">
                54%
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#2E665F]"></div>
                <span className="text-xs text-slate-600">Online</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-black"></div>
                <span className="text-xs text-slate-600">Offline</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Doctor-wise Revenue */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-base font-semibold text-slate-900">
          Doctor-wise Revenue Breakdown
        </h2>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            <Calendar size={14} /> Date
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            <ArrowUpDown size={14} /> Sort By
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            Departments <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-8">
        <div className="grid grid-cols-[0.5fr_1.5fr_1fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
          <div>Rank</div>
          <div>Doctor Name</div>
          <div>Total Revenue</div>
          <div>Online Revenue</div>
          <div>Offline Revenue</div>
          <div>Appointments</div>
          <div>Avg per Appointment</div>
        </div>
        <div className="divide-y divide-slate-100">
          {doctorRevenueData.map((row) => (
            <div
              key={row.rank}
              className="grid grid-cols-[0.5fr_1.5fr_1fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center text-slate-600"
            >
              <div>{row.rank}</div>
              <div className="font-medium text-slate-800">{row.name}</div>
              <div>{row.total}</div>
              <div>{row.online}</div>
              <div>{row.offline}</div>
              <div>{row.appointments}</div>
              <div>{row.avg}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-base font-semibold text-slate-900">
            Online vs Offline Revenue Comparison
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#2E665F]"></div>
              <span className="text-xs text-slate-500">Online Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-black"></div>
              <span className="text-xs text-slate-500">Offline Revenue</span>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-600 bg-white">
              Weekly <ChevronDown size={12} />
            </button>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barGap={12}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f1f5f9"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: "#64748b" }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#64748b" }}
              />
              <Tooltip cursor={{ fill: "transparent" }} />
              <Bar
                dataKey="online"
                fill="#2E665F"
                radius={[4, 4, 0, 0]}
                barSize={40}
              />
              <Bar
                dataKey="offline"
                fill="#000000"
                radius={[4, 4, 0, 0]}
                barSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
