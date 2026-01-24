"use client";

import React, { useState } from "react";
import { Search, Plus, Pencil, Trash2, Check } from "lucide-react";
import Link from "next/link";

export default function RolesPage() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  const roles = [
    {
      id: 1,
      roleName: "Super Admin",
      userName: "Raj Sharma",
      email: "Raj@gmail.com",
      phone: "9081234512",
    },
    {
      id: 2,
      roleName: "Analytics Admin",
      userName: "Nisha Shah",
      email: "Nisha@gmail.com",
      phone: "9875632142",
    },
    {
      id: 3,
      roleName: "Support Admin",
      userName: "Dilip Jain",
      email: "Dilip@gmail.com",
      phone: "9745423167",
    },
    {
      id: 4,
      roleName: "Custom Roles",
      userName: "Neeta Jain",
      email: "Neeta@gmail.com",
      phone: "9765432564",
    },
  ];

  const handleDeleteClick = (id: number) => {
    setSelectedRole(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    setShowDeleteModal(false);
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
      setSelectedRole(null);
    }, 2000);
  };

  return (
    <div>
      <div className="flex flex-col gap-1 mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Roles List</h1>
        <p className="text-slate-500 text-sm mt-1 italic">
          View and manage all admin roles.
        </p>
      </div>

      <div className="flex justify-end gap-4 mb-6">
        <Link
          href="/dashboard/roles/create"
          className="flex items-center gap-2 px-6 py-2 bg-[#3D8176] text-white rounded-lg text-sm font-medium hover:bg-[#2E665F] transition-colors shadow-sm cursor-pointer"
        >
          <Plus size={18} /> Create New Role
        </Link>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search"
            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 outline-none focus:border-[#2E665F] w-[300px]"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-[1.5fr_1.5fr_2fr_1.5fr_1fr] gap-4 px-6 py-4 bg-[#F5F5F5] text-sm font-semibold text-slate-700">
          <div>Role Name</div>
          <div>User Name</div>
          <div>Email Id</div>
          <div>Phone number</div>
          <div className="text-center">Action</div>
        </div>

        <div className="divide-y divide-slate-100">
          {roles.map((role) => (
            <div
              key={role.id}
              className="grid grid-cols-[1.5fr_1.5fr_2fr_1.5fr_1fr] gap-4 px-6 py-5 text-sm items-center text-slate-600"
            >
              <div className="font-medium text-slate-900">{role.roleName}</div>
              <div>{role.userName}</div>
              <div>{role.email}</div>
              <div>{role.phone}</div>
              <div className="flex justify-center gap-3">
                <button className="w-8 h-8 flex items-center justify-center rounded bg-[#2E7D32] text-white hover:bg-green-700 transition-colors shadow-sm cursor-pointer">
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => handleDeleteClick(role.id)}
                  className="w-8 h-8 flex items-center justify-center rounded bg-[#D32F2F] text-white hover:bg-red-700 transition-colors shadow-sm cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm transition-all duration-300">
          <div className="bg-white rounded-2xl p-10 shadow-2xl w-[500px] flex flex-col items-center animate-in fade-in zoom-in duration-200 scale-100">
            <h3 className="text-xl font-medium text-slate-800 mb-8 text-center">
              Are you sure you want to Delete Role?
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
                className="px-8 py-2.5 rounded-xl bg-[#3D8176] text-white font-medium hover:bg-[#2E665F] transition-colors w-32 shadow-md hover:shadow-lg transform active:scale-95"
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
              Role Deleted!!
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
