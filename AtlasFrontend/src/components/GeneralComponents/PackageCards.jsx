import React, { useEffect, useState } from "react";

import {
  Package,
  UserRound,
  Stethoscope,
  CalendarDays,
  Activity,
  CheckCircle2,
  CreditCard,
  CalendarCheck,
  ArrowRight,
  Wallet,
  BadgeCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const PackageCards = ({ packages = [], onDetails }) => {



  const formatCurrency = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    completed: "bg-blue-50 text-blue-700",
    cancelled: "bg-red-50 text-red-700",
  };


  const navigate = useNavigate()

  

  return (
    <div className="w-full space-y-4">

      {packages.length > 0 ? (

        packages.map((pkg) => {

          const progress = pkg.totalSessions
            ? (pkg.doneSessions / pkg.totalSessions) * 100
                : 0;

            let paidAmmount = 0

            if(pkg?.payments?.length > 0)
            {
                pkg.payments.map(pay => paidAmmount += pay?.paid)
            }

          return (
            <div
              key={pkg._id}
              className="bg-white border border-gray-200 rounded-xl p-5 hover:border-emerald-200 transition-colors"
            >

              {/* Header */}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Package size={21} />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-gray-800 capitalize">
                      {pkg.forSession} Package
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {pkg.totalSessions} Total Sessions
                    </p>
                  </div>

                </div>

                <span className={`w-fit px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${
                  statusStyles[pkg.packageStatus] ||
                  "bg-gray-100 text-gray-600"
                }`}>
                  {pkg.packageStatus}
                </span>

              </div>

              {/* Patient & Doctor */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">

                <div className="flex items-center gap-3">

                  <div className="w-9 h-9 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center">
                    <UserRound size={17} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Patient
                    </p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">
                      {pkg.generalPatientInfo?.patientName || "N/A"}
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-3">

                  {pkg.doctor?.avatar ? (
                    <img
                      src={pkg.doctor.avatar}
                      alt={pkg.doctor.fullName}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center">
                      <Stethoscope size={17} />
                    </div>
                  )}

                  <div>
                    <p className="text-xs text-gray-500">
                      Assigned Doctor
                    </p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">
                      {pkg.doctor?.fullName || "N/A"}
                    </p>
                  </div>

                </div>

              </div>

              {/* Session Progress */}

              <div className="mt-5">

                <div className="flex items-center justify-between mb-2">

                  <p className="text-xs font-medium text-gray-600">
                    Session Progress
                  </p>

                  <p className="text-xs font-semibold text-emerald-700">
                    {pkg.doneSessions}/{pkg.totalSessions} Completed
                  </p>

                </div>

                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>

              </div>

              {/* Package Statistics */}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">

                <div className="bg-gray-50 rounded-lg p-3">
                  <Activity size={17} className="text-emerald-700 mb-2" />
                  <p className="text-xs text-gray-500">
                    Total Sessions
                  </p>
                  <p className="text-base font-bold text-gray-800 mt-1">
                    {pkg.totalSessions || 0}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <CheckCircle2 size={17} className="text-emerald-700 mb-2" />
                  <p className="text-xs text-gray-500">
                    Completed
                  </p>
                  <p className="text-base font-bold text-gray-800 mt-1">
                    {pkg.doneSessions || 0}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <CreditCard size={17} className="text-emerald-700 mb-2" />
                  <p className="text-xs text-gray-500">
                    Installments
                  </p>
                  <p className="text-base font-bold text-gray-800 mt-1">
                    {pkg.payments?.length || 0}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <CalendarCheck size={17} className="text-emerald-700 mb-2" />
                  <p className="text-xs text-gray-500">
                    Appointments
                  </p>
                  <p className="text-base font-bold text-gray-800 mt-1">
                    {pkg.appointments?.length || 0}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <Wallet size={17} className="text-emerald-700 mb-2" />
                  <p className="text-xs text-gray-500">
                    Payable
                  </p>
                  <p className="text-base font-bold text-gray-800 mt-1">
                    {formatCurrency(pkg.payable || 0)}
                  </p>
                </div>                

                <div className="bg-gray-50 rounded-lg p-3">
                  <BadgeCheck size={17} className="text-emerald-700 mb-2" />
                  <p className="text-xs text-gray-500">
                    Paid
                  </p>
                  <p className="text-base font-bold text-gray-800 mt-1">
                    {formatCurrency(paidAmmount || 0)}
                  </p>
                </div>

              </div>

              {/* Footer */}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5 pt-4 border-t border-gray-100">

                <div className="items-center">


                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">
                        Package Duration
                      </p>
                      <p className="text-xs font-medium text-gray-700 mt-1">
                        {formatDate(pkg.startingDate)} - {formatDate(pkg.endingDate)}
                      </p>
                    </div>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => navigate("/package-details", {state: {packageId: pkg?._id}})}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg transition-colors shrink-0"
                >
                  Package Details
                  <ArrowRight size={16} />
                </button>

              </div>
              {
                pkg?.comment &&
                <div className="flex mt-2  justify-center">
                  <p className=" italic font-bold text-red-400 ">
                    {pkg?.comment}
                  </p>
                </div>
              }

            </div>
          );
        })

      ) : (

        <div className="bg-white border border-gray-200 rounded-xl py-12 px-5 text-center">

          <div className="w-14 h-14 mx-auto rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mb-3">
            <Package size={25} />
          </div>

          <h3 className="text-sm font-semibold text-gray-800">
            No Packages Found
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            No packages have been created with given filters.
          </p>

        </div>

      )}

    </div>
  );
};

export {PackageCards};
