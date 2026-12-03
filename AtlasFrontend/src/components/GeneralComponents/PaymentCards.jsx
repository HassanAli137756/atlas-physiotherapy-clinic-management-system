
import {
  CreditCard,
  CalendarDays,
  Clock3,
  CheckCircle2,
  CircleAlert,
  Wallet,
  ArrowDownLeft,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { CustomButton } from "../../utils/CustomButton";
import { useNavigate } from "react-router-dom";
import { useAxios } from "../../useAxios";
import { Loading } from "../../utils/Loading";
import { ErrorMessage } from "../../utils/ErrorMessage";

const PackagePaymentHistory = (
  {
    packageId="",
    reFetcher=null,
    packageDetails={},
    payments = []
  }) => {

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


  const navigate = useNavigate()
  const [deleteClicked, setDeleteClicked] = useState(false)
  const [deletingPaymentId, setDeletingPaymentId] = useState("")
  let { data, error, loading, request, setError, setData, setLoading } = useAxios();
  const [msg, setMsg] = useState("");


  
  const removeMsg = (isNavigate) => {
    setTimeout(() => {
      setMsg("");
      reFetcher && packageId ? reFetcher(`/package/get-package-details/${packageId}`) : navigate("/appointment-searcher");
    }, 1500);
  }


  const deletePayment = async () => {

    if(!deletingPaymentId )
    {
      setMsg("Payment id is not provided.")
      removeMsg()
      return;
    }


    console.log("YES requsting");
    

    
    setDeleteClicked(false)
    await request("/package/delete-package-payment", "post", {paymentId: deletingPaymentId})

  }
  



  useEffect(() => {
    
    if(!loading && data)
    {
      setMsg("Successfully removed payment.")

      removeMsg(true)

    }

    



  }, [data])

  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl overflow-hidden">




      {/* Header */}

      <div className="p-5 sm:p-6 border-b flex justify-between border-gray-100">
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
        <div>
          <CustomButton
            onClick={() => navigate("/add-package-payment", {state: {paymentDetails: {...packageDetails}}})}
            classes="
                  flex-1
                  rounded-lg
                  w-full
                  border
                  border-green-200
                  bg-green-50
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-green-700
                  transition
                  hover:border-green-300
                  hover:bg-green-100
                "
            isAllowedDefaultClasses={false}
            name='Add Payment'
          />
        </div>
      </div>

      {/* Payment Cards */}

      <div className="p-5 sm:p-6">


        {payments.length > 0 ? (

          <div className="relative space-y-4">




            {loading && 
            (
              
              <div className="absolute inset-0 z-50  flex items-center justify-center bg-white/70 ">
                <Loading
                msg="Deleting Payment..."
                />
              </div>
            )}


            {msg?.length > 0 && (
              <div className="absolute inset-0 z-50  flex items-center justify-center bg-white/70 ">
                <div className="flex items-center justify-center">

                  <div className=" grid relative gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

                    <p className=" text-emerald-600 ">
                      {msg}
                    </p>
                    
                  </div>

                </div>
              </div>
            )}

            {deleteClicked && (
              <div className="absolute inset-0 z-50  flex items-center justify-center bg-white/70 ">
                <div className="flex items-center justify-center">

                  <div className=" grid relative gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

                    <p className=" text-red-500 ">
                      Are you sure you want to delete this payment.
                    </p>
                    <div className="flex justify-between gap-3">
                      <CustomButton
                        onClick={() => (setDeleteClicked(false), setDeletingPaymentId(""))}
                        classes="
                  flex-1
                  rounded-lg
                  w-full
                  border
                  border-green-200
                  bg-green-50
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-green-700
                  transition
                  hover:border-green-300
                  hover:bg-green-100
                "
                        isAllowedDefaultClasses={false}
                        name='No'
                      />

                      <CustomButton
                        onClick={() => deletePayment()}
                        isAllowedDefaultClasses={false}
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
                        name='Yes'


                      />
                    </div>

                  </div>

                </div>
              </div>
            )}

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

                    {
                      error.length > 0 && payment?._id == deletingPaymentId &&
                      <ErrorMessage
                      message={error}
                      />
                    }

                    <span className={`w-fit flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${isPaid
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
                          onClick={() => (setDeleteClicked(true), setDeletingPaymentId(payment?._id))}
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
                          onClick={() => navigate("/add-package-payment",
                            {
                              state:
                              {
                                isForUpdation: true,
                                paymentDetails:
                                {
                                  ...payment,
                                  paymentId: payment?._id,
                                  packageId: payment?.packageId
                                }
                              }
                            })}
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

export { PackagePaymentHistory };
