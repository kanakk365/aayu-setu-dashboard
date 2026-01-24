"use client";

import React, { useState } from "react";
import { ChevronLeft, Calendar, Clock, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function CreateNotificationPage() {
  const [sendType, setSendType] = useState<"schedule" | "now">("schedule");

  return (
    <div className="mt-4">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <Link
              href="/dashboard/notifications"
              className="mt-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <ChevronLeft size={24} />
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-slate-900">
                Create New Notification
              </h1>
              <p className="text-slate-500 text-sm mt-1 italic">
                Add the details and Create the New Notification
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900 mb-6 border-b border-slate-100 pb-4">
          Create Notification
        </h2>

        <div className="flex gap-8 mb-8 justify-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="sendType"
              checked={sendType === "schedule"}
              onChange={() => setSendType("schedule")}
              className="w-5 h-5 accent-[#2E665F]"
            />
            <span className="text-slate-700 font-medium">Schedule</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="sendType"
              checked={sendType === "now"}
              onChange={() => setSendType("now")}
              className="w-5 h-5 accent-[#2E665F]"
            />
            <span className="text-slate-700 font-medium">Send now</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Notification Title<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter Title"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Particular symptom category
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-[#2E665F] appearance-none cursor-pointer">
                  <option>Cold</option>
                  <option>Fever</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {sendType === "schedule" ? (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Message<span className="text-red-500">*</span>
                  </label>
                  <div className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900">
                    It&apos;s Time to take your evening Medicine
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Schedule Date & Time<span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-4">
                    <div className="relative w-full">
                      <input
                        type="text"
                        value="09/09/2025"
                        className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none"
                        readOnly
                      />
                      <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    </div>
                    <div className="relative w-full">
                      <input
                        type="text"
                        value="09:00:00 AM"
                        className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none"
                        readOnly
                      />
                      <Clock className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Notification Type<span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-[#2E665F] appearance-none cursor-pointer">
                      <option>Choose category</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Message<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Text message"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-4 mt-8">
        <Link
          href="/dashboard/notifications"
          className="px-10 py-2.5 rounded-lg border border-[#3D8176] text-[#3D8176] font-medium hover:bg-emerald-50 transition-colors w-40 text-center"
        >
          Cancel
        </Link>
        <button className="px-10 py-2.5 rounded-lg bg-[#3D8176] text-white font-medium hover:bg-[#2E665F] transition-colors w-40 shadow-sm cursor-pointer">
          {sendType === "schedule" ? "Schedule" : "Send Now"}
        </button>
      </div>
    </div>
  );
}
