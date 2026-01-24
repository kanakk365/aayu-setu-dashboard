"use client";

import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import Link from "next/link";

export default function DoctorsPage() {
  const [activeTab, setActiveTab] = useState("Pending requests");

  const tabs = [
    { name: "Pending requests", count: 19 },
    { name: "Accepted Requests", count: 12 },
    { name: "Rejected Requests", count: 13 },
  ];

  const pendingDoctors = [
    {
      id: 1,
      name: "Dr. Priya Mehta",
      specialization: "Cardiology",
      experience: "10 Years",
      status: "Pending",
    },
    {
      id: 2,
      name: "Dr. Rajesh Singh",
      specialization: "Orthopedics",
      experience: "12 Years",
      status: "Pending",
    },
    {
      id: 3,
      name: "Dr. Anjali Desai",
      specialization: "Dermatology",
      experience: "11 Years",
      status: "Pending",
    },
    {
      id: 4,
      name: "Dr. Vikram Malhotra",
      specialization: "Pediatrics",
      experience: "17 Years",
      status: "Pending",
    },
    {
      id: 5,
      name: "Dr Nisha Sen",
      specialization: "Orthopedics",
      experience: "10 Years",
      status: "Pending",
    },
    {
      id: 6,
      name: "Dr. Sahil Singh",
      specialization: "Pediatrics",
      experience: "11 Years",
      status: "Pending",
    },
    {
      id: 7,
      name: "Dr. Mina Khan",
      specialization: "Orthopedics",
      experience: "10 Years",
      status: "Pending",
    },
    {
      id: 8,
      name: "Dr. Harsh Gupta",
      specialization: "Pediatrics",
      experience: "14Years",
      status: "Pending",
    },
  ];

  const acceptedDoctors = [
    {
      id: 1,
      name: "Dr. Priya Mehta",
      specialization: "Cardiology",
      experience: "10 Years",
      status: "Accepted",
    },
    {
      id: 2,
      name: "Dr. Rajesh Singh",
      specialization: "Orthopedics",
      experience: "12 Years",
      status: "Accepted",
    },
    {
      id: 3,
      name: "Dr. Anjali Desai",
      specialization: "Dermatology",
      experience: "11 Years",
      status: "Accepted",
    },
    {
      id: 4,
      name: "Dr. Vikram Malhotra",
      specialization: "Pediatrics",
      experience: "17 Years",
      status: "Accepted",
    },
    {
      id: 5,
      name: "Dr Nisha Sen",
      specialization: "Orthopedics",
      experience: "10 Years",
      status: "Accepted",
    },
    {
      id: 6,
      name: "Dr. Sahil Singh",
      specialization: "Pediatrics",
      experience: "11 Years",
      status: "Accepted",
    },
    {
      id: 7,
      name: "Dr. Mina Khan",
      specialization: "Orthopedics",
      experience: "10 Years",
      status: "Accepted",
    },
    {
      id: 8,
      name: "Dr. Harsh Gupta",
      specialization: "Pediatrics",
      experience: "14Years",
      status: "Accepted",
    },
  ];

  const rejectedDoctors = [
    {
      id: 1,
      name: "Dr. Priya Mehta",
      specialization: "Cardiology",
      experience: "10 Years",
      status: "Rejected",
    },
    {
      id: 2,
      name: "Dr. Rajesh Singh",
      specialization: "Orthopedics",
      experience: "12 Years",
      status: "Rejected",
    },
    {
      id: 3,
      name: "Dr. Anjali Desai",
      specialization: "Dermatology",
      experience: "11 Years",
      status: "Rejected",
    },
    {
      id: 4,
      name: "Dr. Vikram Malhotra",
      specialization: "Pediatrics",
      experience: "17 Years",
      status: "Rejected",
    },
    {
      id: 5,
      name: "Dr Nisha Sen",
      specialization: "Orthopedics",
      experience: "10 Years",
      status: "Rejected",
    },
    {
      id: 6,
      name: "Dr. Sahil Singh",
      specialization: "Pediatrics",
      experience: "11 Years",
      status: "Rejected",
    },
    {
      id: 7,
      name: "Dr. Mina Khan",
      specialization: "Orthopedics",
      experience: "10 Years",
      status: "Rejected",
    },
    {
      id: 8,
      name: "Dr. Harsh Gupta",
      specialization: "Pediatrics",
      experience: "14Years",
      status: "Rejected",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              All Doctors
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Manage all registered Doctors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#3D8176] text-white rounded-lg text-sm font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer">
              <Plus size={16} /> Register a new doctor
            </button>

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
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 mb-8">
        <div className="flex gap-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`pb-3 text-sm font-medium transition-all relative whitespace-nowrap cursor-pointer ${
                activeTab === tab.name
                  ? "text-[#2E665F]"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.name} ({tab.count})
              {activeTab === tab.name && (
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2E665F] rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl p-6 mt-6">
        <div className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_1.5fr] gap-4 px-6 py-4 bg-[#F5F5F5] rounded-xl text-sm font-semibold text-slate-700">
          <div>Name</div>
          <div>Specialization</div>
          <div>Experience</div>
          <div>Status</div>
          <div className="text-center">Action</div>
        </div>

        <div className="divide-y divide-slate-100">
          {/* Pending Requests Content */}
          {activeTab === "Pending requests" &&
            pendingDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_1.5fr] gap-4 px-6 py-5 items-center text-sm text-slate-600"
              >
                <div className="font-medium text-slate-900">{doctor.name}</div>
                <div>{doctor.specialization}</div>
                <div>{doctor.experience}</div>
                <div className="text-orange-400 font-medium">
                  {doctor.status}
                </div>
                <div className="flex justify-center gap-3">
                  <button className="px-6 py-2 bg-[#D12B2B] text-white rounded-lg text-xs font-semibold hover:bg-[#b52525] transition-colors shadow-sm cursor-pointer w-24">
                    Reject
                  </button>
                  <button className="px-6 py-2 bg-[#3D8176] text-white rounded-lg text-xs font-semibold hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer w-24">
                    Accept
                  </button>
                </div>
              </div>
            ))}

          {/* Accepted Requests Content */}
          {activeTab === "Accepted Requests" &&
            acceptedDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_1.5fr] gap-4 px-6 py-5 items-center text-sm text-slate-600"
              >
                <div className="font-medium text-slate-900">{doctor.name}</div>
                <div>{doctor.specialization}</div>
                <div>{doctor.experience}</div>
                <div className="text-emerald-500 font-medium">
                  {doctor.status}
                </div>
                <div className="flex justify-center gap-3">
                  <Link
                    href={`/dashboard/doctors/${doctor.id}`}
                    className="px-6 py-2 bg-gradient-to-r from-[#2E665F] to-[#397B73] text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity shadow-sm cursor-pointer w-24 flex items-center justify-center"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}

          {/* Rejected Requests Content */}
          {activeTab === "Rejected Requests" &&
            rejectedDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_1.5fr] gap-4 px-6 py-5 items-center text-sm text-slate-600"
              >
                <div className="font-medium text-slate-900">{doctor.name}</div>
                <div>{doctor.specialization}</div>
                <div>{doctor.experience}</div>
                <div className="text-[#D12B2B] font-medium">
                  {doctor.status}
                </div>
                <div className="flex justify-center gap-3">
                  <Link
                    href={`/dashboard/doctors/${doctor.id}`}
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
