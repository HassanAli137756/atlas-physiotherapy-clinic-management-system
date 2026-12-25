
import {
  CalendarDays,
  Clock3,
  CreditCard,
  CircleDollarSign,
  Plus,
  Search,
  ArrowRight,
  UserRoundCheck,
  Stethoscope,
  CheckCircle2,
} from "lucide-react";
import React from "react";
import { AppointmentActions } from "../components/GeneralComponents/AppointmentActions";


function AppointmentCard({ appointment }) {
  const isConfirmed = appointment.status === "done";
  const isPaid = appointment?.isPackageSession ? true : appointment?.paymentId?.paymentStatus == 'paid';

  return (
    <div className="group p-5 transition duration-200 hover:bg-gray-50/60">

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        {/* ================= PATIENT ================= */}
        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-100">
            <UserRoundCheck className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <div className="flex justify-start">
              <h3 className="truncate font-semibold text-gray-900">
              {appointment?.generalPatientInfo?.patientName}
            </h3>
            </div>

            <div className="flex justify-start">
              <p className="mt-0.5 truncate text-sm text-gray-500">
              {appointment.forSession?.slice(0, 1)?.toUpperCase() + appointment?.forSession?.slice(1, appointment?.forSession?.length)}
            </p>
            </div>

            <div className="mt-1 flex items-center gap-1.5">
              <Stethoscope className="h-3.5 w-3.5 text-gray-400" />

              <p className="truncate text-xs text-gray-400">
                {appointment.doctor?.fullName}
              </p>
            </div>
          </div>
        </div>

        {/* ================= DETAILS ================= */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:flex lg:items-center lg:gap-8">

          {/* Time */}
          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-gray-400">
              Time
            </p>

            <div className="flex justify-center items-center gap-1.5 text-sm font-medium text-gray-600">
              <Clock3 className="h-4 w-4 text-emerald-600" />
              {appointment.times.time}
            </div>
          </div>

          {/* Payment */}
          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-gray-400">
              Paid
            </p>

            {
              !appointment?.isPackageSession &&
              <div className="flex justify-center items-center gap-1.5">
              <CircleDollarSign
                className={`h-4 w-4 ${
                  isPaid ? "text-emerald-600" : "text-amber-500"
                }`}
              />

              <div>
                <p
                  className={`text-sm font-semibold ${
                    isPaid ? "text-emerald-600" : "text-amber-600"
                  }`}
                >
                  Rs. {Number(appointment?.paymentId?.paid || 0).toLocaleString()}
                </p>

              </div>
            </div>
            }
          </div>

          {/* Status */}
          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-gray-400">
              Status
            </p>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isConfirmed
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {isConfirmed ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <Clock3 className="h-3.5 w-3.5" />
              )}

              {appointment.status?.slice(0, 1)?.toUpperCase() + appointment?.status?.slice(1, appointment?.status?.length)}
            </span>
          </div>

        </div>

        {/* ================= ACTION ================= */}
        <div className="grid grid-cols-1">
          <div className="flex justify-end p-2.5">
            <div className="relative">
              
                <div className="">
                  <AppointmentActions
                    appointmentDetails={appointment}
                  />
                </div>
            </div>
          </div>


        </div>

      </div>
    </div>
  );
}

export {AppointmentCard}