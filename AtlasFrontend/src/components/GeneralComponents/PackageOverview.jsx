import React, { useEffect, useState } from 'react'

import {
  Package,
  Wallet,
  Banknote,
  CircleDollarSign,
} from "lucide-react";
import { CustomButton } from '../../utils/CustomButton';
import { useNavigate } from 'react-router-dom';
import { useAxios } from '../../useAxios';
import { Loading } from '../../utils/Loading';
import { ErrorMessage } from '../../utils/ErrorMessage';
function PackageOverview(
  {
    packageDetails = {},
    detailItems = [],
    packageName = "",
    totalPayable,
    totalPaid

  }
) {

  const formatCurrency = (amount) =>
    `Rs. ${amount.toLocaleString("en-PK")}`;

  const navigate = useNavigate()

  const [deleteClicked, setDeleteClicked] = useState(false)
  let { data, error, loading, request, setError, setData, setLoading } = useAxios();
  const [msg, setMsg] = useState("");


  
  const removeMsg = (isNavigate) => {
    setTimeout(() => {
      setMsg("");
      if(isNavigate)
      {
        navigate("/package-searcher");
      }
    }, 1500);
  }

  const deletePackage = async () => {

    if(!packageDetails?._id )
    {
      setError("Package id is not provided.")
      return;
    }


    
    setDeleteClicked(false)

    
    await request(`/package/delete-package/${packageDetails?._id}`, "delete")

  }

  useEffect(() => {

    if (!loading && data) {
      setMsg(data?.message || "Operation completed successfully.")

      removeMsg(true)

    }
  }, [data])


  return (

    <div className="relative bg-white border border-gray-200 rounded-2xl overflow-hidden">

      {loading && 
            (
              
              <div>
                <Loading
                msg="Deleting Package..."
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
              <div className="absolute inset-0 z-99  flex items-center justify-center bg-white/70 ">
                <div className="flex items-center justify-center">

                  <div className=" grid relative gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

                    <p className=" text-red-500 ">
                      Are you sure you want to delete this package.
                    </p>
                    <div className="flex justify-between gap-3">
                      <CustomButton
                        onClick={() => (setDeleteClicked(false))}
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
                        onClick={() => deletePackage()}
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
                      : "bg-emerald-50 text-emerald-700"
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


          {
            error &&
            <ErrorMessage
            message={error}
            />
          }


        <div className='sm:flex sm:justify-end'>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-5 pt-4 border-t border-gray-100">

            <div className="flex items-center gap-2">
              <CustomButton
              onClick={() => setDeleteClicked(true)}
                isAllowedDefaultClasses={false}
                name="Delete"
                classes="
  flex-1
  w-full
  rounded-lg
  border
  border-red-300
  bg-white
  px-4
  py-2
  text-sm
  font-semibold
  text-red-500
  transition-all
  duration-200
  hover:bg-red-50
  hover:border-red-400
  hover:text-red-600
  active:bg-red-100
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-red-200
"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/book-package", { state: { isForUpdation: true, packageDetails: { ...packageDetails, payments: [], appointments: [] } } })}
                className="w-full sm:w-auto flex items-center
                            justify-center gap-2 px-4 py-2.5 rounded-xl
                            bg-emerald-700 hover:bg-emerald-800
                            text-white text-sm font-medium transition-colors"
              >
                Edit
              </button>
            </div>

          </div>
        </div>


      </div>
    </div>
  )
}

export { PackageOverview }