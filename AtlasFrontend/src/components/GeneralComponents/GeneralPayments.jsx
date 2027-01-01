import React, { useEffect, useState } from "react";
import {
  CalendarDays,
  CircleDollarSign,
  Clock3,
  WalletCards,
} from "lucide-react";
import { CustomButton } from "../../utils/CustomButton";
import { DateInput } from "../../utils/DateInput";
import { useNavigate } from "react-router-dom";
import { useAxios } from "../../useAxios";
import { Loading } from "../../utils/Loading";

const GeneralPayments = () => {

  const [summaryCards, setSummeryCards] = useState(
  [


          {
            title: "Today's Payment",
            value: 0,
            description: "Collected today",
            icon: CircleDollarSign,
            iconStyle: "bg-blue-50 text-blue-600",
          },
          {
            title: "Pending Today's Payment",
            value: 0,
            description: "Still pending today",
            icon: Clock3,
            iconStyle: "bg-amber-50 text-amber-600",
          },
          {
            title: "Monthly Payment",
            value: 0,
            description: "Total collected this month",
            icon: WalletCards,
            iconStyle: "bg-emerald-50 text-emerald-600",
          },

        ]
  )

  const navigate = useNavigate()


  let { data, error, loading, request, setError } = useAxios()



  const fetchPayments = async () => {



    await request("/receptionist/get-short-payment-summery")



  }

  useEffect(() => {
    fetchPayments()
  }, [])


  useEffect(() => {

    if (!loading && data) {
      console.error("data in GeneralPayments", data?.monthlyPaid?.paidAmount);

      setSummeryCards(
        [


          {
            title: "Today's Payment",
            value: data?.todaysPaid?.paidAmmount || 0,
            description: "Collected today",
            icon: CircleDollarSign,
            iconStyle: "bg-blue-50 text-blue-600",
          },
          {
            title: "Pending Today's Payment",
            value: data?.todayPendingPayment?.pendingAmmount || 0,
            description: "Still pending today",
            icon: Clock3,
            iconStyle: "bg-amber-50 text-amber-600",
          },
          {
            title: "Monthly Payment",
            value: data?.monthlyPaid?.paidAmmount || 0,
            description: "Total collected this month",
            icon: WalletCards,
            iconStyle: "bg-emerald-50 text-emerald-600",
          },

        ]
      )
    }

  }, [data && loading])


  console.log("");




  const formatAmount = (amount) => Number(amount).toLocaleString("en-PK");

  return (
  <div className="min-h-full relative bg-[#f5f8f7] p-4 sm:p-6 lg:p-8"> 
  <div className="mx-auto max-w-7xl">

    {
          loading &&
          <Loading
          classes="absolute inset-0 z-50"
          />
        }


    {/* Header */}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Payments
        </h1>

        <p className="mt-1 hidden sm:block text-sm text-gray-500">
          Track daily, pending, and monthly payments across all doctors.
        </p>
      </div>


    </div>

    {/* Summary Cards */}
    <div className="grid grid-cols-1 gap-4 ">
      {summaryCards?.map((card) => {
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
