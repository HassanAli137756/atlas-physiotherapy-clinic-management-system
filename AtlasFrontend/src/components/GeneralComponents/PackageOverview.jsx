import React from 'react'

import {
  Package,
  Wallet,
  Banknote,
  CircleDollarSign,
} from "lucide-react";
function PackageOverview(
{
    detailItems=[],
    packageName="",
    totalPayable,
    totalPaid

}
) {
    
  const formatCurrency = (amount) =>
    `Rs. ${amount.toLocaleString("en-PK")}`;


  return (
    
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

        {/* Header */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-gray-100">

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Package size={24} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {packageName}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Package Details
              </p>
            </div>
          </div>

        </div>

        <div className="p-5 sm:p-6 space-y-7">


          {/* Package Information */}

          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Package Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {detailItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index} className="flex rounded-2xl p-5 shadow-sm items-start gap-3">

                        <div className={`w-10 h-10 shrink-0 rounded-lg  flex items-center justify-center 
                        ${(item.value == "pending" || item.value == "partial")
                            ? "bg-amber-50 text-amber-700"
                            :  "bg-emerald-50 text-emerald-700"
                            }`}>
                            <Icon size={19} />
                        </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 mb-1">
                        {item.label}
                      </p>

                      <p className="text-sm capitalize font-semibold text-gray-800 wrap-break-word">
                        {item.value}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>
          </div>

          {/* Financial Summary */}

          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Payment Summary
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              {/* Total Payable */}

              <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-gray-500 font-medium">
                    Total Payable
                  </p>
                  <CircleDollarSign size={19} className="text-gray-500" />
                </div>

                <h3 className="text-lg font-bold text-gray-800">
                  {formatCurrency(totalPayable)}
                </h3>
              </div>

              {/* Total Paid */}

              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-emerald-700 font-medium">
                    Total Paid
                  </p>
                  <Wallet size={19} className="text-emerald-700" />
                </div>

                <h3 className="text-lg font-bold text-emerald-800">
                  {formatCurrency(totalPaid)}
                </h3>
              </div>

              {/* Remaining Amount */}

              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-100">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-amber-700 font-medium">
                    Remaining Amount
                  </p>
                  <Banknote size={19} className="text-amber-700" />
                </div>

                <h3 className="text-lg font-bold text-amber-800">
                  {formatCurrency(totalPayable - totalPaid)}
                </h3>
              </div>

            </div>
          </div>

        </div>
      </div>
  )
}

export {PackageOverview}