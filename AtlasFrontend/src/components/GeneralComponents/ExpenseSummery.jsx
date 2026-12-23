import React from "react";

import {
  Stethoscope,
  Wallet,
  TrendingUp
} from "lucide-react";

const ExpenseSummary = ({
  totalClinicalExpenses = 0,
  totalNonClinicalExpenses = 0,
  netTotal = 0
}) => {

  const summaryCards = [
    {
      title: "Total Clinical Expenses",
      amount: totalClinicalExpenses,
      icon: Stethoscope,
      iconStyle: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Total Non-Clinical Expenses",
      amount: totalNonClinicalExpenses,
      icon: Wallet,
      iconStyle: "bg-blue-50 text-blue-600"
    },
    {
      title: "Net Total Expenses",
      amount: netTotal,
      icon: TrendingUp,
      iconStyle: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">

      {/* Section Heading */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Expense Summary
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Overview of clinical and non-clinical clinic expenses.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm"
            >

              <div className="flex items-center justify-between gap-3">

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <h3 className="text-2xl font-bold text-gray-800 mt-2">
                    Rs. {Number(card.amount).toLocaleString("en-PK")}
                  </h3>
                </div>

                <div className={`h-11 w-11 shrink-0 rounded-lg flex items-center justify-center ${card.iconStyle}`}>
                  <Icon size={21} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
};


export {ExpenseSummary};
