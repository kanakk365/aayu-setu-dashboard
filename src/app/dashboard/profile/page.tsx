"use client";

import React from "react";

export default function ProfilePage() {
  return (
    <div>
      <div className="flex flex-col gap-1 mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
        <p className="text-slate-500 text-sm mt-1 italic">
          Manage your account info securely
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
        <h2 className="text-base font-semibold text-slate-800 mb-8 border-b border-slate-100 pb-4">
          Profile details
        </h2>

        <div className="flex items-start gap-12">
          <div className="w-24 h-24 rounded-full bg-[#3D8176] flex items-center justify-center text-white text-4xl font-medium shrink-0">
            J
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 w-full">
            <div>
              <div className="text-xs text-slate-500 font-medium mb-1.5">
                Name
              </div>
              <div className="text-sm font-semibold text-slate-900 opacity-80">
                John Jacobs
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 font-medium mb-1.5">
                Email ID
              </div>
              <div className="text-sm font-semibold text-slate-900 opacity-80">
                John@gmail.com
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 font-medium mb-1.5">
                Password
              </div>
              <div className="text-sm font-semibold text-slate-900 opacity-80">
                J8987766
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 font-medium mb-1.5">
                Phone number
              </div>
              <div className="text-sm font-semibold text-slate-900 opacity-80">
                +91 9086432567
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button className="px-10 py-2.5 rounded-lg bg-[#B91C1C] text-white font-medium hover:bg-red-800 transition-colors shadow-sm cursor-pointer">
          Logout
        </button>
      </div>
    </div>
  );
}
