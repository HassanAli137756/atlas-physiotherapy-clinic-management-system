
import React, { useEffect } from 'react'

import { useState } from "react";
import {
    ReceiptText,
    Banknote,
    CalendarDays,
    Trash2,
    AlertCircle
} from "lucide-react";
import { useLocation, useNavigate } from 'react-router-dom';
import { useAxios } from '../../useAxios';
import { ErrorMessage } from '../../utils/ErrorMessage';
import { ScreenBlankError } from '../../utils/ScreenBlankError';
import { Loading } from '../../utils/Loading';

const DeleteExpense = () => {

    const [showConfirmation, setShowConfirmation] = useState(false);
    const { state } = useLocation()
    const [msg, setMsg] = useState("")
    const navigate = useNavigate()


    let { data, error, loading, request, setError } = useAxios()









    const deleteExp = async (data, isSettFields) => {



        await request("/expense/delete-expense", "post", { expenseId: state?._id })



    }

    useEffect(() => {

        if (data && !loading) {
            setMsg(data?.message || "Operation completed successfully.")
            setTimeout(() => {
                navigate("/expense-tracker")
            }, 1000);
        }


    }, [data, loading])




    return (
        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">

            {/* Expense Details */}
            <div className="space-y-4">

                {/* Title */}
                <div className="flex items-center gap-3">
                    <div className="h-11 w-11 shrink-0 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <ReceiptText size={21} />
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">Expense Title</p>
                        <h3 className="text-base font-semibold text-gray-800">
                            {state?.title}
                        </h3>
                    </div>
                </div>

                {/* Amount */}
                <div className="flex items-center justify-between py-3 border-y border-gray-100">
                    <div className="flex items-center gap-2 text-gray-500">
                        <Banknote size={17} />
                        <span className="text-sm">Expense Amount</span>
                    </div>

                    <span className="text-lg font-bold text-gray-800">
                        Rs. {Number(state?.ammount).toLocaleString("en-PK")}
                    </span>
                </div>

                {/* Expense Type */}
                <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Expense Type</span>

                    <span className="text-sm font-medium text-gray-700">
                        {state?.expenseType === "clinical"
                            ? "Clinical"
                            : "Non-Clinical"}
                    </span>
                </div>

                {/* Spending Date */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-500">
                        <CalendarDays size={16} />
                        <span className="text-sm">Spending Date</span>
                    </div>

                    <span className="text-sm font-medium text-gray-700">
                        {new Date(state?.spendingDate).toLocaleDateString("en-GB")}
                    </span>
                </div>

                {/* Description */}
                {state?.description && (
                    <div className="pt-2">
                        <p className="text-xs text-gray-500 mb-1">Description</p>
                        <p className="text-sm text-gray-700">
                            {state?.description}
                        </p>
                    </div>
                )}

            </div>

            {/* Delete Button */}
            {!showConfirmation && (
                <button
                    type="button"
                    onClick={() => setShowConfirmation(true)}
                    className="w-full mt-5 flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-100 transition-colors"
                >
                    <Trash2 size={16} />
                    Delete Expense
                </button>
            )}

            {
                loading &&
                <Loading />
            }
            {
                msg.length > 0 &&
                <ScreenBlankError
                    msg={msg}
                />
            }

            {
                error?.length > 0 &&
                <div >
                    <div className="flex justify-center" >
                        <div>
                            <ErrorMessage
                                message={error}
                            />
                        </div>
                    </div>
                </div>
            }

            {/* Delete Confirmation */}
            {showConfirmation && (
                <div className="mt-5 rounded-lg border border-red-100 bg-red-50/70 p-4">

                    <div className="flex items-start gap-2">
                        <AlertCircle size={19} className="text-red-500 shrink-0 mt-0.5" />

                        <p className="text-sm font-medium text-gray-700">
                            Are you sure you want to delete this expense?
                        </p>
                    </div>

                    <div className="flex items-center gap-3 mt-4">

                        <button
                            disabled={loading}
                            type="button"
                            onClick={() => {
                                deleteExp(state?._id);
                            }}
                            className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
                        >
                            Yes, Delete
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowConfirmation(false)}
                            className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            No, Cancel
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
};


export { DeleteExpense }