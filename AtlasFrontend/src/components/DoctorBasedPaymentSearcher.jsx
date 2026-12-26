import React, { useEffect, useState } from "react";
import {  SlidersHorizontal, CalendarDays, Search,  } from "lucide-react";

import { useSelector } from "react-redux";
import { useAxios } from "../useAxios";
import { useForm } from "react-hook-form";
import { Loading } from "../utils/Loading";
import { GeneralDoctorWisePayment } from "./GeneralComponents/GeneralDoctorWisePayment";
import { useNavigate } from "react-router-dom";
import { DateInput } from "../utils/DateInput";
import { GeneralPayments } from "./GeneralComponents/GeneralPayments";

let startingDefault = new Date()
let endingDefault = new Date()
startingDefault.setDate((startingDefault.getDate() - startingDefault.getDay()) + 1)
endingDefault.setDate(startingDefault.getDate() + 5)



const DoctorBasedPaymentSearcher = (
  {

    showProfile = false,
    showPatientName = false,
    showEmail = false,
    showSelectDoctor = false,
    showCellNo = false,

    className = "",
  }) => {


  const searchingFields = useSelector(state => state.paymentSearcherReducer.paymentSearchingFields)
  const [startingDate, setStartingDate] = useState(startingDefault.toLocaleDateString("en-CA"));
  const [endingDate, setEndingDate] = useState(endingDefault.toLocaleDateString("en-CA"));
  const navigate = useNavigate()




  const { register, handleSubmit, formState: { errors } } = useForm()
  let { data, error, loading, request, setError } = useAxios()
  const
    {
      userData,
    }
      = useSelector(state => state.userReducer.userInfo)



      






  const fetchPayments = async (data) => {



      await request("/receptionist/get-doctor-based-payment-details", "post",

          {
              "starting": startingDate,
              "ending": endingDate
          }

      )


  }

  useEffect(() => {




    if (!userData?.userProfileId) {
      setError("There is no user provided");
    }
    fetchPayments(data = { ...searchingFields })
  }, [])






  return (
    <div>



      <section
        className={`w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${className}`}
      >
        {
          loading &&
          <Loading />
        }


        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-gray-100 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <SlidersHorizontal size={21} />
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-bold tracking-tight text-gray-900">
                Advanced Search
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Apply filters to find the records you need.
              </p>
            </div>
          </div>

        </div>

        <br />
        {/* Search Fields */}
        <div className=" border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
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
                  <div className="p-3">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                          <DateInput
                              max={endingDate}
                              label={"Starting Date"}
                              defaultValue={startingDate}
                              onChange={(date) => setStartingDate(date)}
                          />

                          <DateInput
                              min={startingDate}
                              label={"Ending Date"}
                              defaultValue={endingDate}
                              onChange={(date) => setEndingDate(date)}
                          />

                      </div>


                      <div>
                          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-end">

                            <button
                            onClick={() => fetchPayments()}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 sm:w-auto"
                              >
                                  <Search size={17} />
                                  Search Records
                              </button>
                          </div>
                      </div>


                  </div>
              </div>


      </section>
      <br />

      {
        !loading && data &&
        <div>


        <GeneralDoctorWisePayment
        
        cashTotal={data?.otherData?.overAllCashTotal?.paidAmount || 0}
        onlineTotal={data?.otherData?.overAllOnlineTotal?.paidAmount || 0}
        checkUpTotal={data?.otherData?.checkUpTotal?.paidAmount || 0}
          cuppingTotal={data?.otherData?.cuppingTotal?.paidAmount || 0}
          dryNeedlingTotal={data?.otherData?.dryNeedlingTotal?.paidAmount || 0}
          netTotal={data?.otherData?.overAllTotal?.paidAmount || 0}
          physioTotal={data?.otherData?.physioTotal?.paidAmount || 0}

        isReceptionist={true}
        doctorsPaymentList={data?.doctorsDetails}
        />


        </div>

      }


    </div>
  );
};

export { DoctorBasedPaymentSearcher };
