"use client";

import React, { useState } from "react";
import { ChevronLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function CreateRolePage() {
  const [showPassword, setShowPassword] = useState(false);
  const [permissions, setPermissions] = useState({
    Doctors: { view: false, create: false, edit: true, delete: true },
    Users: { view: true, create: null, edit: true, delete: true }, // null means not applicable/dash
    "AI Management": { view: true, create: true, edit: null, delete: true },
    Notification: { view: true, create: false, edit: null, delete: null },
    Dashboard: { view: true, create: null, edit: null, delete: null },
    Appointments: { view: true, create: null, edit: null, delete: null },
    Revenue: { view: true, create: null, edit: null, delete: null },
  });

  const togglePermission = (module: string, action: string) => {
    // This is just a UI mock, so we won't strictly implement logic unless needed.
    // For now, let's just allow toggling for non-null values if needed,
    // or just render static as per image. The image shows checkboxes (checked/unchecked) and dashes.
    // I will render them as interactive checkboxes for demonstration.
  };

  const modules = Object.keys(permissions);

  return (
    <div className="mt-4">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <Link
              href="/dashboard/roles "
              className="mt-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <ChevronLeft size={24} />
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-slate-900">
                Create New Role
              </h1>
              <p className="text-slate-500 text-sm mt-1 italic">
                Add the details and Create the New Role
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Details Form */}
      <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm mb-8">
        <h2 className="text-base font-semibold text-slate-900 mb-6 border-b border-slate-100 pb-4">
          Basic details
        </h2>

        <div className="grid grid-cols-2 gap-8 mb-6">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Role Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Name of the Role"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              User Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Name of User"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Email Id<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter Email Id"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Phone number"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Create Password<span className="text-red-500">*</span>
            </label>
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F] pr-10"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Permission Matrix */}
      <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm mb-8">
        <h2 className="text-base font-semibold text-slate-900 mb-6">
          Permission Matrix
        </h2>

        <div className="overflow-hidden">
          <div className="grid grid-cols-5 gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700 rounded-t-xl text-center">
            <div className="text-left pl-4">Module</div>
            <div>View</div>
            <div>Create</div>
            <div>Edit</div>
            <div>Delete</div>
          </div>

          <div className="divide-y divide-slate-100 border-x border-b border-slate-100 rounded-b-xl">
            {/* 
                   We will hardcode the rows based on the image state for faithful reproduction. 
                 */}
            {/* Doctors Row */}
            <div className="grid grid-cols-5 gap-4 px-6 py-5 text-sm items-center text-center">
              <div className="text-left pl-4 font-medium text-slate-600">
                Doctors
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 border-2 border-slate-300 rounded bg-white"></div>
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 border-2 border-slate-300 rounded bg-white"></div>
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
            </div>

            {/* Users Row */}
            <div className="grid grid-cols-5 gap-4 px-6 py-5 text-sm items-center text-center">
              <div className="text-left pl-4 font-medium text-slate-600">
                Users
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
            </div>

            {/* AI Management Row */}
            <div className="grid grid-cols-5 gap-4 px-6 py-5 text-sm items-center text-center">
              <div className="text-left pl-4 font-medium text-slate-600">
                AI Management
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
            </div>

            {/* Notification Row */}
            <div className="grid grid-cols-5 gap-4 px-6 py-5 text-sm items-center text-center">
              <div className="text-left pl-4 font-medium text-slate-600">
                Notification
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 border-2 border-slate-300 rounded bg-white"></div>
              </div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="font-bold text-slate-800 text-lg">-</div>
            </div>

            {/* Dashboard Row */}
            <div className="grid grid-cols-5 gap-4 px-6 py-5 text-sm items-center text-center">
              <div className="text-left pl-4 font-medium text-slate-600">
                Dashboard
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="font-bold text-slate-800 text-lg">-</div>
            </div>

            {/* Appointments Row */}
            <div className="grid grid-cols-5 gap-4 px-6 py-5 text-sm items-center text-center">
              <div className="text-left pl-4 font-medium text-slate-600">
                Appointments
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="font-bold text-slate-800 text-lg">-</div>
            </div>

            {/* Revenue Row */}
            <div className="grid grid-cols-5 gap-4 px-6 py-5 text-sm items-center text-center">
              <div className="text-left pl-4 font-medium text-slate-600">
                Revenue
              </div>
              <div className="flex justify-center">
                <div className="w-5 h-5 bg-[#4CAF50] rounded flex items-center justify-center text-white">
                  <CheckIcon />
                </div>
              </div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="font-bold text-slate-800 text-lg">-</div>
              <div className="font-bold text-slate-800 text-lg">-</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8">
        <Link
          href="/dashboard/roles"
          className="px-10 py-2.5 rounded-lg border border-[#3D8176] text-[#3D8176] font-medium hover:bg-emerald-50 transition-colors w-40 text-center"
        >
          Cancel
        </Link>
        <button className="px-10 py-2.5 rounded-lg bg-[#3D8176] text-white font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer w-40">
          Add Role
        </button>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}
