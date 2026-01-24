"use client";

import React from "react";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function AppointmentDetailsPage() {
  const params = useParams();
  const appointmentId = params.id as string;

  // Mock data
  const data = {
    doctorName: "Dr. Priya Mehta",
    appointmentId: "A001",
    appointmentInfo: {
      id: "A001",
      dateTime: "20-01-2026 , 10:00 AM",
      mode: "Online",
      status: "Scheduled",
    },
    doctorDetails: {
      name: "Dr.Priya Mehta",
      specialization: "Cardiology",
      id: "U001",
      mode: "Online",
    },
    patientDetails: {
      name: "Nisha Shah",
      userId: "K001",
      age: "23",
      gender: "Female",
      contact: "9098976545",
      paymentStatus: "Paid",
    },
  };

  return (
    <div className="mt-8">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <Link
              href="/dashboard/appointments"
              className="mt-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <ChevronLeft size={24} />
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-slate-900 whitespace-nowrap">
                {data.doctorName} - Appointment ID: {data.appointmentId}
              </h1>
              <p className="text-slate-500 text-sm mt-1 italic">
                View all the details about the appointment here
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {/* Appointment Info Card */}
        <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 mb-8 border-b border-slate-100 pb-4">
            Appointment Info
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-8">
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Appointment ID:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.appointmentInfo.id}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Date & Time:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.appointmentInfo.dateTime}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Consultation Mode:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.appointmentInfo.mode}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Appointment Status:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.appointmentInfo.status}
              </div>
            </div>
          </div>
        </div>

        {/* Doctor Details Card */}
        <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 mb-8 border-b border-slate-100 pb-4">
            Doctor Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-8">
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Doctor Name:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.doctorDetails.name}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Specialization:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.doctorDetails.specialization}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Doctor ID:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.doctorDetails.id}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Consultation Mode:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.doctorDetails.mode}
              </div>
            </div>
          </div>
        </div>

        {/* Patient Details Card */}
        <div className="bg-white rounded-xl border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 mb-8 border-b border-slate-100 pb-4">
            Patient Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-8">
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Patient Name:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.patientDetails.name}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                User ID:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.patientDetails.userId}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Age:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.patientDetails.age}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Gender:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.patientDetails.gender}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Contact Number:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.patientDetails.contact}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-1.5">
                Payment Status:
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {data.patientDetails.paymentStatus}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
