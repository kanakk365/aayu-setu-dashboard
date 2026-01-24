"use client";

import React from "react";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const usersData = [
  {
    id: 1,
    name: "Rohan Mehta",
    email: "rohan24@gmail.com",
    joinedOn: "Oct 6",
    phone: "9024516789",
  },
  {
    id: 2,
    name: "Sia Sharma",
    email: "Sia14@gmail.com",
    joinedOn: "Oct 5",
    phone: "9022316789",
  },
  {
    id: 3,
    name: "Lily Singh",
    email: "lily12@gmail.com",
    joinedOn: "Oct 5",
    phone: "9456516789",
  },
  {
    id: 4,
    name: "Nia Verma",
    email: "Nia21@gmail.com",
    joinedOn: "Oct 4",
    phone: "9231232126",
  },
  {
    id: 5,
    name: "Sen Das",
    email: "Das23@gmail.com",
    joinedOn: "Oct 4",
    phone: "9213098542",
  },
  {
    id: 6,
    name: "Mira Shah",
    email: "MShah@gmail.com",
    joinedOn: "Oct 3",
    phone: "9023516789",
  },
  {
    id: 7,
    name: "Mira Shah",
    email: "MShah@gmail.com",
    joinedOn: "Oct 3",
    phone: "9124516789",
  },
  {
    id: 8,
    name: "Disha A.",
    email: "Disha23@gmail.com",
    joinedOn: "Oct 2",
    phone: "9924516789",
  },
];

export default function UsersPage() {
  return (
    <div>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">All Users</h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage all registered users.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F] w-[200px]"
            />
          </div>

          {/* Dropdowns */}
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            Contributed Revenue <ChevronDown size={14} />
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            Appointment booked <ChevronDown size={14} />
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
            <Calendar size={14} /> Date
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl p-6 mt-8">
        {/* Table Header */}
        <div className="grid grid-cols-[1.5fr_2fr_1fr_1.5fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] rounded-xl text-sm font-semibold text-slate-700">
          <div>Name</div>
          <div>Email</div>
          <div>Joined On</div>
          <div>Phone No</div>
          <div className="text-center">Action</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-slate-100">
          {usersData.map((user) => (
            <div
              key={user.id}
              className="grid grid-cols-[1.5fr_2fr_1fr_1.5fr_1fr] gap-4 px-6 py-5 items-center text-sm text-slate-600"
            >
              <div className="font-medium text-slate-900">{user.name}</div>
              <div className="truncate">{user.email}</div>
              <div>{user.joinedOn}</div>
              <div>{user.phone}</div>
              <div className="flex justify-center">
                <Link href={`/dashboard/users/${user.id}`}>
                  <button className="bg-gradient-to-r from-[#2E665F] to-[#397B73] text-white px-8 py-2 rounded-lg text-xs font-medium transition-all shadow-sm cursor-pointer hover:shadow-md">
                    View
                  </button>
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
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#2E665F] text-white hover:bg-[#25524c] transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#2E665F] text-white hover:bg-[#25524c] transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
