import React from "react";
import { ReceiptText } from "lucide-react";
import { GeneralPaymentCards } from "./GeneralPaymentCards";

const PaymentCardSection = ({ payments = [] }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 mt-6">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          {/* Icon Box matching your theme */}
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
            <ReceiptText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800 leading-tight">
              Payment Records
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Complete history of individual and package session payments
            </p>
          </div>
        </div>

        {/* Dynamic Count Badge */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Total Records: {payments.length}
          </span>
        </div>
      </div>

      {/* Cards List Section */}
      <GeneralPaymentCards
      payments={payments}
      />
    </div>
  );
};

export {PaymentCardSection};
