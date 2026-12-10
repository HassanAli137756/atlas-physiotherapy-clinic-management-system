import React, { useState } from "react";
import {
  CalendarDays,
  CircleDollarSign,
  Clock3,
  WalletCards,
} from "lucide-react";
import {CustomButton} from "../../utils/CustomButton";
import {DateInput} from "../../utils/DateInput";

const GeneralPayments = (
  {
    reload = null,
    startingDate = new Date().toLocaleDateString("en-CA"),
    endingDate = new Date().toLocaleDateString("en-CA"),
    setStartingDate = null,
    setEndingDate = null,
    
    monthlyPaid = 0,
    
    todaysPaid = 0,
    todayPendingPayment = 0,

  }
) => {

  const summaryCards = [

    {
      title: "Today's Payment",
      value: todaysPaid,
      description: "Collected today",
      icon: CircleDollarSign,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Today's Payment",
      value: todayPendingPayment,
      description: "Still pending today",
      icon: Clock3,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "Monthly Payment",
      value: monthlyPaid,
      description: "Total collected this month",
      icon: WalletCards,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
  ];



  const formatAmount = (amount) => Number(amount).toLocaleString("en-PK");

  return (<div className="min-h-full bg-[#f5f8f7] p-4 sm:p-6 lg:p-8"> <div className="mx-auto max-w-7xl space-y-6">


    {/* Header */}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Payments
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Track daily, pending, and monthly payments across all doctors.
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-white px-4 py-2.5 shadow-sm">
        <CalendarDays size={17} className="text-emerald-600" />
        <span className="text-sm font-medium text-gray-600">
          {new Date().toLocaleDateString("en-US", { dateStyle: "medium" })}
        </span>
      </div>
    </div>

    {/* Date Filters */}
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
          <CalendarDays size={18} />
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">
            Payment Period
          </h2>

          <p className="text-xs text-gray-500">
            Select dates to calculate payment records.
          </p>
        </div>
      </div>

      <div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <DateInput
            label={"Starting Date"}
            onChange={(d) => setStartingDate?.(d)}
            defaultValue={startingDate}
            max={endingDate}
            
            />
          </div>

          <div>
            <DateInput
            label={"Ending Date"}
            onChange={(d) => setEndingDate?.(d)}
            defaultValue={endingDate}
            max={endingDate}
            
            />
          </div>

        </div>
        <br />
        <div className="flex justify-end">
          <div>
            <CustomButton
              onClick={() => reload?.()}
              classes="gap-2 px-6 py-2.5 text-white font-medium text-sm md:text-base"
              name="Fetch Data"
            />
          </div>
        </div>
      </div>
    </div>

    {/* Summary Cards */}
    <div className="grid grid-cols-1 gap-4 ">
      {summaryCards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="min-w-full rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm flex justify-start font-medium text-gray-500">
                  {card.title}
                </p>

                <h2 className="mt-2 truncate flex justify-start text-2xl font-bold text-gray-900 sm:text-3xl">
                  Rs. {formatAmount(Number(card.value || 0))}
                </h2>

                <p className="mt-1 truncate flex justify-start text-xs text-gray-400">
                  {card.description}
                </p>
              </div>

              <div
                className={`shrink-0 rounded-xl p-3 ${card.iconStyle}`}
              >
                <Icon size={21} />
              </div>
            </div>
          </div>
        );
      })}
    </div>

    

    
    

  </div>
  </div>

  );
};

export { GeneralPayments };
