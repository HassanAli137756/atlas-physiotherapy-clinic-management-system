
import {
  CreditCard,
  CalendarDays,
  Clock3,
  CheckCircle2,
  CircleAlert,
  Wallet,
  ArrowDownLeft,
} from "lucide-react";
import React from "react";
import { CustomButton } from "../../utils/CustomButton";

const PackagePaymentHistory = ({ payments = [] }) => {

  const formatCurrency = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;

  const formatDate = (date) => {
    if (!date) return "Not paid yet";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl overflow-hidden">

      {/* Header */}

      <div className="p-5 sm:p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CreditCard size={21} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-gray-800">
              Payment History
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Track package payments and outstanding amounts.
            </p>
          </div>

        </div>
      </div>

      {/* Payment Cards */}

      <div className="p-5 sm:p-6">

        {payments.length > 0 ? (

          <div className="space-y-4">

            {payments.map((payment, index) => {

              const isPaid =
                payment.paid >= payment.payable;

              const remaining =
                Math.max(payment.payable - payment.paid, 0);

              return (
                <div
                  key={payment._id || index}
                  className="border border-gray-200 rounded-xl p-4 sm:p-5 hover:border-emerald-200 transition-colors"
                >

                  {/* Card Top */}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-lg bg-gray-50 text-emerald-700 flex items-center justify-center">
                        <Wallet size={19} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          Payment #{payments.length - index}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {formatDate(payment.paymentDate)}
                        </p>
                      </div>

                    </div>

                    <span className={`w-fit flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                      isPaid
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {isPaid ? (
                        <CheckCircle2 size={14} />
                      ) : (
                        <Clock3 size={14} />
                      )}

                      {isPaid ? "Paid" : "Pending"}
                    </span>

                  </div>

                  {/* Amount Details */}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">

                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">
                        Payable Amount
                      </p>
                      <p className="text-sm font-semibold text-gray-800">
                        {formatCurrency(payment.payable)}
                      </p>
                    </div>

                    <div className="bg-emerald-50/70 rounded-lg p-3">
                      <p className="text-xs text-emerald-700 mb-1">
                        Paid Amount
                      </p>
                      <p className="text-sm font-semibold text-emerald-800">
                        {formatCurrency(payment.paid)}
                      </p>
                    </div>

                    <div className="bg-amber-50/70 rounded-lg p-3">
                      <p className="text-xs text-amber-700 mb-1">
                        Remaining Amount
                      </p>
                      <p className="text-sm font-semibold text-amber-800">
                        {formatCurrency(remaining)}
                      </p>
                    </div>

                  </div>

                  {/* Dates */}

                        <div className="flex justify-between">
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-5 pt-4 border-t border-gray-100">

                                <div className="flex items-center gap-2">
                                    <CalendarDays size={16} className="text-gray-400" />

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Demanding Date
                                        </p>
                                        <p className="text-sm font-medium text-gray-700 mt-0.5">
                                            {formatDate(payment.demandingDate)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-emerald-600" />

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Payment Date
                                        </p>
                                        <p className="text-sm font-medium text-gray-700 mt-0.5">
                                            {formatDate(payment.paymentDate)}
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-5 pt-4 border-t border-gray-100">

                              <div className="flex items-center gap-2">
                                  <CustomButton
                                      isAllowedDefaultClasses={false}
                                      name="Delete"
                                      classes="
                                        flex-1
                                        rounded-lg
                                        border
                                        border-red-200
                                        w-full
                                        bg-red-50
                                        px-4
                                        py-2
                                        text-sm
                                        font-semibold
                                        text-red-600
                                        transition
                                        hover:border-red-300
                                        hover:bg-red-100
                                        "
                                  />
                              </div>

                              <div className="flex items-center gap-2">
                                  <button
                                      className="w-full sm:w-auto flex items-center
                            justify-center gap-2 px-6 py-3 rounded-xl
                            bg-emerald-700 hover:bg-emerald-800
                            text-white text-sm font-medium transition-colors"
                                  >
                                      Edit
                                  </button>
                              </div>

                            </div>

                        </div>


                    </div>
                );
            })}

                  </div>

        ) : (

          /* Empty State */

          <div className="py-12 flex flex-col items-center text-center">

            <div className="w-14 h-14 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mb-3">
              <CreditCard size={25} />
            </div>

            <h3 className="text-sm font-semibold text-gray-800">
              No Payment Records
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              No payments have been recorded for this package yet.
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export {PackagePaymentHistory};
