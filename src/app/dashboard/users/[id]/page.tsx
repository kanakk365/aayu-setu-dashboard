"use client";

import React from "react";
import {
  ChevronLeft,
  Eye,
  Download,
  Search,
  Calendar,
  Check,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function UserDetailsPage() {
  const params = useParams();
  const userId = params.id as string;
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState("Basic Details");
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [showSuccessModal, setShowSuccessModal] = React.useState(false);

  const handleConfirmDelete = () => {
    setShowDeleteModal(false);
    setShowSuccessModal(true);
    // Mimic API delay then redirect
    setTimeout(() => {
      setShowSuccessModal(false);
      router.push("/dashboard/users");
    }, 2000);
  };

  // Mock data - in a real app, fetch based on userId
  const userData = {
    name: "Rohan Mehta",
    id: "U001",
    status: "Active",
    details: {
      fullName: "Rohan Mehta",
      age: "35 Years",
      gender: "Male",
      phone: "9024516789",
      email: "rohan@gmail.com",
      joinedOn: "Oct 6",
    },
  };

  const tabs = [
    "Basic Details",
    "Medical History",
    "Documents & Reports",
    "Appointments",
    "Groups",
    "Wearable Data",
  ];

  return (
    <div className="mt-8">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <Link
              href="/dashboard/users"
              className="mt-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <ChevronLeft size={24} />
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-semibold text-slate-900">
                  {userData.name} - User ID: {userId || userData.id}
                </h1>
                <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-medium">
                  {userData.status}
                </span>
              </div>
              <p className="text-slate-500 text-sm mt-1 italic">
                View all the details about the User here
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
              Delete User
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 mb-8">
        <div className="flex gap-8">
          {tabs.map((tab, index) => (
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
        {/* Basic Details Tab */}
        {activeTab === "Basic Details" && (
          <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
            <h2 className="text-base font-semibold text-slate-800 mb-6 border-b border-slate-100 pb-4">
              Basic Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-4">
              <div>
                <div className="text-xs text-slate-400 font-medium mb-1">
                  Full Name:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {userData.details.fullName}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1">
                  Age:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {userData.details.age}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1">
                  Gender:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {userData.details.gender}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1">
                  Phone Number:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {userData.details.phone}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1">
                  Email Id:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {userData.details.email}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1">
                  Joined On:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {userData.details.joinedOn}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Medical History Tab */}
        {activeTab === "Medical History" && (
          <div className="flex flex-col gap-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Total Medication
                </div>
                <div className="text-2xl font-semibold text-slate-900">3</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Active
                </div>
                <div className="text-2xl font-semibold text-slate-900">1</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Discontinued medicines
                </div>
                <div className="text-2xl font-semibold text-slate-900">2</div>
              </div>
            </div>

            {/* Medication Timeline Label */}
            <h2 className="text-base font-semibold text-slate-900">
              Medication Timeline
            </h2>

            {/* Timeline Table */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Medication</div>
                <div>Status</div>
                <div>Start Date</div>
                <div>End date</div>
                <div className="text-right">Compliance</div>
              </div>

              <div className="divide-y divide-slate-100">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center">
                  <div className="text-slate-600 font-medium">
                    Metformin 500mg
                  </div>
                  <div className="text-emerald-500 font-medium">Active</div>
                  <div className="text-slate-500">01/12/2025</div>
                  <div className="text-slate-500">-</div>
                  <div className="text-right text-slate-600">90%</div>
                </div>

                <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center">
                  <div className="text-slate-600 font-medium">Aspirin 75mg</div>
                  <div className="text-red-500 font-medium">Discontinued</div>
                  <div className="text-slate-500">02/02/2025</div>
                  <div className="text-slate-500">01/12/2025</div>
                  <div className="text-right text-slate-600">67%</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Documents & Reports Tab */}
        {activeTab === "Documents & Reports" && (
          <div className="flex flex-col gap-8">
            <h2 className="text-base font-semibold text-slate-900">
              Uploaded Documents
            </h2>

            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-[2fr_1.5fr_2fr_1.5fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Document Name</div>
                <div>Category</div>
                <div>Doctor name</div>
                <div>Upload Date</div>
                <div className="text-center">AI Report</div>
                <div className="text-center">Action</div>
              </div>

              <div className="divide-y divide-slate-100">
                {["Blood Test Report", "ECG Report"].map((doc, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[2fr_1.5fr_2fr_1.5fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center"
                  >
                    <div className="text-slate-700 font-medium">{doc}</div>
                    <div className="text-slate-600">Lab Report</div>
                    <div className="text-slate-600">
                      {idx === 0 ? "Dr. Ram Sharma" : "Dr. Ria Jain"}
                    </div>
                    <div className="text-slate-500">
                      {idx === 0 ? "01/12/2025" : "02/02/2025"}
                    </div>
                    <div className="flex justify-center gap-2">
                      <button className="p-1.5 bg-black text-white rounded hover:opacity-80 transition-opacity">
                        <Eye size={14} />
                      </button>
                      <button className="p-1.5 bg-[#3D8176] text-white rounded hover:bg-[#2E665F] transition-colors">
                        <Download size={14} />
                      </button>
                    </div>
                    <div className="flex justify-center gap-2">
                      <button className="p-1.5 bg-black text-white rounded hover:opacity-80 transition-opacity">
                        <Eye size={14} />
                      </button>
                      <button className="p-1.5 bg-[#3D8176] text-white rounded hover:bg-[#2E665F] transition-colors">
                        <Download size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === "Appointments" && (
          <div className="flex flex-col gap-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Total Appointments
                </div>
                <div className="text-2xl font-semibold text-slate-900">1</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Online
                </div>
                <div className="text-2xl font-semibold text-slate-900">1</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Offline
                </div>
                <div className="text-2xl font-semibold text-slate-900">0</div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <h2 className="text-base font-semibold text-slate-900">
                Appointment History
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
              <div className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Doctor</div>
                <div>Date & Time</div>
                <div>Type</div>
                <div>Payment</div>
                <div>Fee</div>
                <div className="text-center">Status</div>
              </div>
              <div className="divide-y divide-slate-100">
                {["Dr. Priya Mehta", "Dr. Priya Mehta"].map((doc, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center"
                  >
                    <div className="text-slate-600 font-medium">{doc}</div>
                    <div className="text-slate-600">20/01/2026 10:00 AM</div>
                    <div className="text-slate-600">Online</div>
                    <div className="text-slate-600">Paid</div>
                    <div className="text-slate-600">₹500</div>
                    <div className="text-center text-slate-600">Scheduled</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Groups Tab */}
        {activeTab === "Groups" && (
          <div className="flex flex-col gap-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Total Groups
                </div>
                <div className="text-2xl font-semibold text-slate-900">1</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Groups Created
                </div>
                <div className="text-2xl font-semibold text-slate-900">0</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Groups Joined
                </div>
                <div className="text-2xl font-semibold text-slate-900">1</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Groups Deleted
                </div>
                <div className="text-2xl font-semibold text-slate-900">0</div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <h2 className="text-base font-semibold text-slate-900">
                User Groups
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
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Group Name</div>
                <div>Type</div>
                <div className="text-center">Members</div>
                <div className="text-right">Created Date</div>
              </div>
              <div className="divide-y divide-slate-100">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center">
                  <div className="text-slate-600 font-medium">
                    Diabetes Support Group
                  </div>
                  <div className="text-slate-600">Joined</div>
                  <div className="text-center text-slate-600">245</div>
                  <div className="text-right text-slate-600">10/12/2025</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wearable Data Tab */}
        {activeTab === "Wearable Data" && (
          <div className="flex flex-col gap-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Steps Today (Goal: 10,000)
                </div>
                <div className="text-2xl font-semibold text-emerald-600">
                  8,542
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Sleep (Goal: 8 hours)
                </div>
                <div className="text-2xl font-semibold text-[#2E665F]">7.2</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="text-xs text-slate-400 font-medium mb-2">
                  Heart Rate (bpm)
                </div>
                <div className="text-2xl font-semibold text-[#2E665F]">72</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
              <h2 className="text-base font-semibold text-slate-800 mb-6 border-b border-slate-100 pb-4">
                Wearable Device Information
              </h2>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-xs text-slate-400 font-medium mb-1">
                    Device Status:
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    Connected
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium mb-1">
                    Device Name:
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    Fitbit Charge 5
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium mb-1">
                    Last Sync:
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    2026-01-19 08:30 AM
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-base font-semibold text-slate-900">
              Wearable Data History
            </h2>

            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-6 gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Date</div>
                <div>Time</div>
                <div>Steps</div>
                <div>Sleep (hrs)</div>
                <div className="text-center">Avg HR (bpm)</div>
                <div className="text-right">Source</div>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  {
                    date: "19 Jan 2026",
                    time: "08:30 AM",
                    steps: "8,542",
                    sleep: "7.2",
                    hr: "72",
                  },
                  {
                    date: "18 Jan 2026",
                    time: "09:10 AM",
                    steps: "9,104",
                    sleep: "6.8",
                    hr: "75",
                  },
                  {
                    date: "17 Jan 2026",
                    time: "08:45 AM",
                    steps: "7,980",
                    sleep: "6.7",
                    hr: "70",
                  },
                  {
                    date: "16 Jan 2026",
                    time: "08:30 AM",
                    steps: "8,542",
                    sleep: "9.2",
                    hr: "72",
                  },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-6 gap-4 px-6 py-5 text-sm items-center"
                  >
                    <div className="text-slate-600 font-medium">{row.date}</div>
                    <div className="text-slate-600">{row.time}</div>
                    <div className="text-slate-600">{row.steps}</div>
                    <div className="text-slate-600">{row.sleep}</div>
                    <div className="text-center text-slate-600">{row.hr}</div>
                    <div className="text-right text-slate-600">Fitbit</div>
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
              Are you sure you want to Delete User?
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
              User Deleted!!
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
