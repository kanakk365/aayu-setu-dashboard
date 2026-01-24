"use client";

import React, { useState } from "react";
import { Search, Calendar, ChevronDown, Upload } from "lucide-react";

export default function AIManagementPage() {
  const [activeTab, setActiveTab] = useState("Data Feeding");

  const tabs = ["Data Feeding", "AI Reports", "Logs & Monitoring"];

  const datasets = [
    {
      id: "DS001",
      name: "Medical Records Dataset",
      size: "2.4 GB",
      records: "15,420",
      uploadDate: "10/01/2026",
      status: "Validated",
    },
    {
      id: "DS002",
      name: "Medication Database",
      size: "850 MB",
      records: "8,920",
      uploadDate: "12/01/2026",
      status: "Validated",
    },
    {
      id: "DS003",
      name: "Health Metrics Dataset",
      size: "1.2 GB",
      records: "12,340",
      uploadDate: "15/01/2026",
      status: "Processing",
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            AI Management
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage AyusSetu AI data, models, and reports
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Total Reports
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">3</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Active Datasets
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">3</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Model Version
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">v2.4</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-xs text-slate-400 font-medium mb-2">
            Success Rate
          </div>
          <div className="text-2xl font-semibold text-[#2E665F]">98.5%</div>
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

      {activeTab === "Data Feeding" && (
        <div className="flex flex-col gap-8">
          {/* Create/Upload Form */}
          <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 mb-6 border-b border-slate-100 pb-4">
              Create Notification
            </h2>

            <div className="grid grid-cols-2 gap-8 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  DataBase Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter Database Name"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Upload File<span className="text-red-500">*</span>
                </label>
                <div className="relative w-full">
                  <input
                    type="text"
                    placeholder="Choose File File format (CSV, JSON, PDF, DICOM,)"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F] pr-10"
                    readOnly
                  />
                  <Upload className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 cursor-pointer" />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">
                Data source mapping
              </h3>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Source Field<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="patient__id"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Target Field<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="user_id"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button className="px-10 py-2.5 rounded-lg border border-[#3D8176] text-[#3D8176] font-medium hover:bg-emerald-50 transition-colors w-40">
                Cancel
              </button>
              <button className="px-10 py-2.5 rounded-lg bg-[#3D8176] text-white font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer whitespace-nowrap px-8">
                Upload Dataset
              </button>
            </div>
          </div>

          {/* Uploaded Datasets Table */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Uploaded Datasets
            </h3>
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-[1fr_2fr_1fr_1fr_1.5fr_1fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
                <div>Dataset ID</div>
                <div>Name</div>
                <div>Size</div>
                <div>Records</div>
                <div>Upload Date</div>
                <div>Status</div>
                <div className="text-center">Action</div>
              </div>
              <div className="divide-y divide-slate-100">
                {datasets.map((ds) => (
                  <div
                    key={ds.id}
                    className="grid grid-cols-[1fr_2fr_1fr_1fr_1.5fr_1fr_1fr] gap-4 px-6 py-5 text-sm items-center"
                  >
                    <div className="text-slate-600">{ds.id}</div>
                    <div className="text-slate-600 font-medium">{ds.name}</div>
                    <div className="text-slate-600">{ds.size}</div>
                    <div className="text-slate-600">{ds.records}</div>
                    <div className="text-slate-600">{ds.uploadDate}</div>
                    <div
                      className={`font-medium ${ds.status === "Validated" ? "text-emerald-500" : "text-red-500"}`}
                    >
                      {ds.status}
                    </div>
                    <div className="flex justify-center">
                      <button className="px-4 py-1.5 bg-[#3D8176] text-white rounded text-xs font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer w-24">
                        Validate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
