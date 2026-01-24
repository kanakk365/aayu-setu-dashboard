"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  Search,
  Calendar,
  ChevronDown,
  Check,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DoctorDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const doctorId = params.id as string;
  const [activeTab, setActiveTab] = useState("Basic Details");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleConfirmDelete = () => {
    setShowDeleteModal(false);
    setShowSuccessModal(true);
    // Mimic API delay then redirect
    setTimeout(() => {
      setShowSuccessModal(false);
      router.push("/dashboard/doctors");
    }, 2000);
  };

  // Mock data
  const doctorData = {
    name: "Dr. Priya Mehta",
    id: "U001",
    status: "Approved",
    details: {
      fullName: "Dr. Priya Mehta",
      qualification: "MD, DM Cardiology",
      specialization: "Cardiology",
      experience: "12 years",
      email: "priya.mehta@hospital.com",
      phone: "+91 9123456789",
      onlineFee: "₹500",
      offlineFee: "₹800",
      registrationDate: "01/10/2025",
    },
  };

  const tabs = ["Basic Details", "Availibility", "Performance", "Patient Data"];

  const revenueData = [
    { month: "JAN", online: 22000, offline: 10000 },
    { month: "FEB", online: 29000, offline: 10000 },
    { month: "MAR", online: 10000, offline: 20000 },
    { month: "APR", online: 8000, offline: 20000 },
    { month: "MAY", online: 22000, offline: 30000 },
    { month: "JUN", online: 13000, offline: 20000 },
    { month: "JUL", online: 22000, offline: 40000 },
    { month: "AUG", online: 33000, offline: 20000 },
    { month: "SEP", online: 39000, offline: 20000 },
    { month: "OCT", online: 22000, offline: 34000 },
    { month: "NOV", online: 22000, offline: 26000 },
    { month: "DEC", online: 11000, offline: 20000 },
  ];

  const patients = [
    {
      name: "Rohan Mehta",
      email: "rohan24@...",
      joined: "Oct 6",
      phone: "9024516789",
    },
    {
      name: "Sia Sharma",
      email: "sia14@...",
      joined: "Oct 5",
      phone: "9022316789",
    },
    {
      name: "Lily Singh",
      email: "lily12@...",
      joined: "Oct 5",
      phone: "9456516789",
    },
    {
      name: "Nia Verma",
      email: "Nia21@...",
      joined: "Oct 4",
      phone: "9231232126",
    },
    {
      name: "Sen Das",
      email: "Das23@...",
      joined: "Oct 4",
      phone: "9213098542",
    },
    {
      name: "Mira Shah",
      email: "MShah@...",
      joined: "Oct 3",
      phone: "9023516789",
    },
    {
      name: "Mira Shah",
      email: "MShah@...",
      joined: "Oct 3",
      phone: "9124516789",
    },
    {
      name: "Disha A.",
      email: "Disha23@...",
      joined: "Oct 2",
      phone: "9924516789",
    },
  ];

  return (
    <div className="mt-8">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <Link
              href="/dashboard/doctors"
              className="mt-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <ChevronLeft size={24} />
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-semibold text-slate-900">
                  {doctorData.name} - Doctor ID: {doctorData.id}
                </h1>
                <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-medium">
                  {doctorData.status}
                </span>
              </div>
              <p className="text-slate-500 text-sm mt-1 italic">
                View all the details about the doctor here
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="px-6 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer">
              Edit
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-6 py-2 bg-[#3D8176] text-white rounded-lg text-sm font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer"
            >
              Delete Doctor
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 mb-8">
        <div className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium transition-all relative cursor-pointer ${
                activeTab === tab
                  ? "text-[#2E665F]"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2E665F] rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div>
        {activeTab === "Basic Details" && (
          <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
            <h2 className="text-base font-semibold text-slate-800 mb-8 border-b border-slate-100 pb-4">
              Personal & Professional Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-8">
              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Full Name:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.fullName}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Qualification:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.qualification}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Specialization:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.specialization}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Experience:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.experience}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Email:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.email}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Phone:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.phone}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Online Consultation Fee:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.onlineFee}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Offline Consultation Fee:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.offlineFee}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1.5">
                  Registration Date:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {doctorData.details.registrationDate}
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === "Availibility" && (
          <div className="flex flex-col gap-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Total Slots
                </div>
                <div className="text-2xl font-semibold text-slate-900">80</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Scheduled
                </div>
                <div className="text-2xl font-semibold text-slate-900">34</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Online
                </div>
                <div className="text-2xl font-semibold text-slate-900">49</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Offline
                </div>
                <div className="text-2xl font-semibold text-slate-900">23</div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <h2 className="text-base font-semibold text-slate-900">
                Slot-wise Availability
              </h2>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 w-[200px]"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white">
                  <Calendar size={14} /> Date
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-[1.5fr_1fr_1.5fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Date</div>
                <div>Day</div>
                <div>Time Slot</div>
                <div>Mode</div>
                <div>Status</div>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  "09:00 - 09:30",
                  "09:30 - 10:00",
                  "10:00 - 10:30",
                  "10:30 - 11:00",
                  "11:00 - 11:30",
                ].map((slot, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[1.5fr_1fr_1.5fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center"
                  >
                    <div className="text-slate-600 font-medium">
                      22 Jan 2026
                    </div>
                    <div className="text-slate-600">Wed</div>
                    <div className="text-slate-600">{slot}</div>
                    <div className="text-slate-600">
                      {idx % 2 === 0 ? "Online" : "Offline"}
                    </div>
                    <div className="text-slate-600">
                      {idx % 2 === 0 ? "Available" : "Booked"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "Performance" && (
          <div className="flex flex-col gap-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Total Appointments
                </div>
                <div className="text-2xl font-semibold text-slate-900">342</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Total Revenue
                </div>
                <div className="text-2xl font-semibold text-slate-900">
                  ₹185K
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Conversion Rate
                </div>
                <div className="text-2xl font-semibold text-slate-900">68%</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Total Patients
                </div>
                <div className="text-2xl font-semibold text-slate-900">156</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-base font-semibold text-slate-900">
                  Online vs Offline Revenue Comparison
                </h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#2E665F]"></div>
                    <span className="text-xs text-slate-500">
                      Online Revenue
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-black"></div>
                    <span className="text-xs text-slate-500">
                      Offline Revenue
                    </span>
                  </div>
                  <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-600 bg-white">
                    Weekly <ChevronDown size={12} />
                  </button>
                </div>
              </div>

              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData} barGap={8}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f5f9"
                    />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#64748b" }}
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
                      barSize={12}
                    />
                    <Bar
                      dataKey="offline"
                      fill="#000000"
                      radius={[4, 4, 0, 0]}
                      barSize={12}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Patient Data" && (
          <div className="flex flex-col gap-8">
            <div className="flex justify-end items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 w-[300px]"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white">
                <Calendar size={14} /> Date
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-[1.5fr_1.5fr_1fr_1.5fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Name</div>
                <div>Email</div>
                <div>Joined On</div>
                <div>Phone No</div>
                <div className="text-center">Action</div>
              </div>
              <div className="divide-y divide-slate-100">
                {patients.map((patient, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[1.5fr_1.5fr_1fr_1.5fr_1fr] gap-4 px-6 py-5 text-sm items-center"
                  >
                    <div className="text-slate-600 font-medium">
                      {patient.name}
                    </div>
                    <div className="text-slate-600">{patient.email}</div>
                    <div className="text-slate-600">{patient.joined}</div>
                    <div className="text-slate-600">{patient.phone}</div>
                    <div className="flex justify-center gap-3">
                      <Link
                        href={`/dashboard/users/1`}
                        className="px-6 py-2 bg-[#3D8176] text-white rounded-lg text-xs font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer w-24 flex items-center justify-center"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm transition-all duration-300">
          <div className="bg-white rounded-2xl p-10 shadow-2xl w-[500px] flex flex-col items-center animate-in fade-in zoom-in duration-200 scale-100">
            <h3 className="text-xl font-medium text-slate-800 mb-8 text-center">
              Are you sure you want to Delete Doctor?
            </h3>
            <div className="flex gap-6 w-full justify-center">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-8 py-2.5 rounded-xl border border-[#3D8176] text-[#3D8176] font-medium hover:bg-emerald-50 transition-colors w-32"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-8 py-2.5 rounded-xl bg-[#3D8176] text-white font-medium hover:bg-[#2E665F] transition-colors w-32"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm transition-all duration-300">
          <div className="bg-white rounded-2xl p-10 shadow-2xl w-[400px] flex flex-col items-center animate-in fade-in zoom-in duration-200">
            <div className="w-20 h-20 bg-[#3D8176] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-100">
              <Check size={40} strokeWidth={4} className="text-white" />
            </div>
            <h3 className="text-xl font-medium text-slate-800">
              Doctor Deleted!!
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
