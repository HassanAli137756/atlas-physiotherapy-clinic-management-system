import React from 'react'
import {SummerCards} from "../Patient/utils/SummerCards";
import {
  CreditCard,
  Stethoscope,
  WalletCards,
  ArrowUpRight,
  Banknote,
  Sparkles,
  SyringeIcon,
} from "lucide-react";
import {SessionBasedPaymentDetails} from './SessionBasedPaymentDetails';
function GeneralDoctorWisePayment(
{
    isReceptionist = false,

    doctorsPaymentList=[],
    checkUpTotal = 0,
    cuppingTotal = 0,
    dryNeedlingTotal = 0,
    netTotal = 0,
    physioTotal = 0,
    onlineTotal=0,
    cashTotal=0,
}
) {
    
  const formatAmount = (amount) => Number(amount).toLocaleString("en-PK");

    return (

        
        <div>
            {/* Doctor Payments */}
            {
                isReceptionist &&
                <div className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Doctor-wise Payments
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Physiotherapy and cupping collection for each doctor.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {doctorsPaymentList.length > 0 ? doctorsPaymentList.map((doctor) => {

                            return (
                                <div
                                    key={doctor._id}
                                    className="rounded-2xl border  border-gray-100 bg-white p-5 shadow-sm transition hover:border-emerald-100 hover:shadow-md"
                                >
                                    {/* Doctor Header */}
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <img
                                                alt="Err"
                                                src={doctor?.avatar}
                                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-700" />

                                            <div className="min-w-0">
                                                <h3 className="truncate font-semibold text-gray-900">
                                                    {doctor.fullName}
                                                </h3>

                                                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500">
                                                    <Stethoscope size={13} />
                                                    Doctor Payment Summary
                                                </div>
                                            </div>
                                        </div>

                                        <div className="shrink-0 rounded-lg bg-emerald-50 p-2 text-emerald-600">
                                            <Banknote size={18} />
                                        </div>
                                    </div>

                                    {/* Payment Breakdown */}
                                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                            <p className="text-xs font-medium text-gray-500">
                                                Physio Total
                                            </p>

                                            <p className="mt-2 truncate text-lg font-bold text-gray-900">
                                                Rs. {formatAmount(doctor?.doctorPayments?.physioTotal?.paidAmount || 0)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                            <p className="text-xs font-medium text-gray-500">
                                                Check-Up Total
                                            </p>

                                            <p className="mt-2 truncate text-lg font-bold text-gray-900">
                                                Rs. {formatAmount(doctor?.doctorPayments?.checkUpTotal?.paidAmount || 0)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                            <p className="text-xs font-medium text-gray-500">
                                                Cupping Total
                                            </p>

                                            <p className="mt-2 truncate text-lg font-bold text-gray-900">
                                                Rs. {formatAmount(doctor?.doctorPayments?.cuppingTotal?.paidAmount || 0)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                            <p className="text-xs font-medium text-gray-500">
                                                Dry-Needling Total
                                            </p>

                                            <p className="mt-2 truncate text-lg font-bold text-gray-900">
                                                Rs. {formatAmount(doctor?.doctorPayments?.dryNeedlingTotal?.paidAmount || 0)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                            <p className="text-xs font-medium text-gray-500">
                                                Cash Total
                                            </p>

                                            <p className="mt-2 truncate text-lg font-bold text-gray-900">
                                                Rs. {formatAmount(doctor?.doctorPayments?.cashTotal?.paidAmount || 0)}
                                            </p>
                                        </div>
                                        
                                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                            <p className="text-xs font-medium text-gray-500">
                                                Online Total
                                            </p>

                                            <p className="mt-2 truncate text-lg font-bold text-gray-900">
                                                Rs. {formatAmount(doctor?.doctorPayments?.onlineTotal?.paidAmount || 0)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Doctor Total */}
                                    <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-600 px-4 py-3.5 text-white">
                                        <div>
                                            <p className="text-xs font-medium text-emerald-100">
                                                Doctor Total
                                            </p>

                                            <p className="mt-0.5 text-lg font-bold">
                                                Rs. {formatAmount(doctor?.doctorPayments?.netTotal?.paidAmount || 0)}
                                            </p>
                                        </div>

                                        <ArrowUpRight size={19} />
                                    </div>
                                </div>
                            );
                        }) :
                            <div className="min-w-full rounded-2xl border  border-gray-100 bg-white p-5 shadow-sm transition hover:border-emerald-100 hover:shadow-md">
                                <h3>
                                    In data base there is no doctor available
                                </h3>
                            </div>
                        }
                    </div>
                </div>
            }

<br />

            {/* Monthly Hisaab */}

            <SessionBasedPaymentDetails
            cashTotal={cashTotal}
            onlineTotal={onlineTotal}
            checkUpTotal={checkUpTotal}
            cuppingTotal={cuppingTotal}
            dryNeedlingTotal={dryNeedlingTotal}
            netTotal={netTotal}
            physioTotal={physioTotal}
            />
        </div>
    )
}

export {GeneralDoctorWisePayment}