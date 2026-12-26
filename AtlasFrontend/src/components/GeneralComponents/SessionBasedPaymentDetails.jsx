import React from 'react'
import {
    Accessibility,
    Stethoscope,
    WalletCards,
    Sparkles,
    SyringeIcon,
    ReceiptText,
    Wallet,
    Landmark,
} from "lucide-react";
import { CustomButton } from '../../utils/CustomButton';
import { useNavigate } from 'react-router-dom';

function SessionBasedPaymentDetails(
    {
        isExpenseShow = false,
        cashTotal = 0,
        onlineTotal = 0,
        checkUpTotal = 0,
        cuppingTotal = 0,
        dryNeedlingTotal = 0,
        netTotal = 0,
        physioTotal = 0,
        expenseAmmount = 0,
    }
) {


    const formatAmount = (amount) => Number(amount).toLocaleString("en-PK");

    const navigate = useNavigate()

    return (
        <div><div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b grid sm:flex sm:justify-between border-gray-100 p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Payment Period Summary
                        </h2>

                        <p className="mt-1 hidden sm:block text-sm text-gray-500">
                            Complete payment period summary of all types of sessions.
                        </p>
                    </div>
                </div>
                <div>
                    <CustomButton
                        name='Expense Tracker'
                        onClick={() => navigate("/expense-tracker")}
                    />
                </div>
            </div>

            <br />
            <div className="p-4 divide-y divide-gray-100  sm:divide-x sm:divide-y-0">
                {/* Physio */}

                <div className="grid sm:grid-cols-2 gap-4">

                    {/* Physio */}
                    <div className="p-5 sm:p-6  rounded-2xl border border-gray-200 ">
                        <div className="flex items-center gap-3 ">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Accessibility size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Physio Total
                                </p>

                                <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                    Rs. {formatAmount(physioTotal)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Cupping */}
                    <div className="p-5 sm:p-6  rounded-2xl border border-gray-200  ">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                                <Sparkles size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Cupping Total
                                </p>

                                <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                    Rs. {formatAmount(cuppingTotal)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Checkups */}
                    <div className="p-5 sm:p-6  rounded-2xl border border-gray-200 ">
                        <div className="flex items-center gap-3 ">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Stethoscope size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    CheckUps Total
                                </p>

                                <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                    Rs. {formatAmount(checkUpTotal)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* DryNeedling */}
                    <div className="p-5 sm:p-6  rounded-2xl border border-gray-200  ">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                                <SyringeIcon size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Dry-Needling Total
                                </p>

                                <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                    Rs. {formatAmount(dryNeedlingTotal)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CashTotal */}
                    <div className="p-5 sm:p-6  rounded-2xl border border-gray-200  ">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                                <Landmark size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Cash Total
                                </p>

                                <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                    Rs. {formatAmount(cashTotal)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* OnlineTotal */}
                    <div className="p-5 sm:p-6  rounded-2xl border border-gray-200  ">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                                <Landmark size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Online Total
                                </p>

                                <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                    Rs. {formatAmount(onlineTotal)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {
                        isExpenseShow &&

                        <div className="p-5 sm:p-6  rounded-2xl border border-gray-200  ">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                                    <ReceiptText size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Expense Ammount
                                    </p>

                                    <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                        Rs. {formatAmount(expenseAmmount)}
                                    </p>
                                </div>
                            </div>
                        </div>

                    }
                    {
                        isExpenseShow &&


                        <div className="p-5 sm:p-6  rounded-2xl border border-gray-200  ">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                                    <Wallet size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Payment without Expense
                                    </p>

                                    <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                                        Rs. {formatAmount(netTotal)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    }
                </div>


                <br />
                {/* Net Total */}
                <div className="bg-emerald-50/60 p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-emerald-600 p-3 text-white">
                            <WalletCards size={20} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-medium text-emerald-700">
                                Net Total
                            </p>

                            <p className="mt-1 truncate text-2xl font-bold text-emerald-800">
                                Rs. {formatAmount(netTotal - expenseAmmount)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div></div>
    )
}

export { SessionBasedPaymentDetails }