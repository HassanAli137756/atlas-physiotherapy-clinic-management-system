import React, { useEffect, useState } from 'react';
import {
    Receipt,
    Banknote,
    Calendar,
    User,
    Stethoscope,
    CreditCard,
    Trash2,
    AlertTriangle,
    AlertCircle,
} from 'lucide-react';
import { Loading } from '../../utils/Loading';
import { ErrorMessage } from '../../utils/ErrorMessage';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAxios } from '../../useAxios';

const DeletePaymentCard = () => {
    const [showModal, setShowModal] = useState(false);

    const { state } = useLocation()

    const [paymentData, setPaymentData] = useState(state?.paymentData)
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB');
    };

    const getFormattedPaymentMethod = () => {
        const way = paymentData.paymentWay || '';
        const account = paymentData.paymentAccount || '';

        if (way.toLowerCase() === 'cash' || !account.trim()) {
            return way;
        }
        return `${way} (${account})`;
    };

    const handleConfirmYes = async () => {
        setShowModal(false);

        await request("/appointments/delete-payment", "post", { paymentId: paymentData?._id })

    };


    const navigate = useNavigate()
    let { data, error, loading, request, setError, setData, setLoading } = useAxios();
    const [msg, setMsg] = useState("");



    const removeMsg = (isNavigate) => {
        setTimeout(() => {
            setMsg("");
            isNavigate ? navigate("/payment-searcher") : null
        }, 1500);
    }


    console.log("stata: ", state);




    useEffect(() => {

        if (!loading && data) {
            setMsg(data?.message || "Operation completed successfully.")

            removeMsg(true)

        }
    })

    useEffect(() => {

        setPaymentData(state?.paymentData)
    }, [state?.paymentData])


    return (
        <div className="max-w-5xl mx-auto p-6">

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


            {/* Main Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">

                {/* Top Header Section */}
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                            <Receipt className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-400">Patient Name</p>
                            <h2 className="text-lg font-bold text-gray-800">
                                {paymentData.generalPatientInfo?.patientName || 'N/A'}
                            </h2>
                        </div>
                    </div>

                    {/* Payment Status Badge */}
                    <span
                        className={`px-3 py-1 text-xs font-semibold uppercase rounded-full ${paymentData?.paymentStatus?.toLowerCase() === 'paid'
                                ? 'bg-emerald-50 text-emerald-600'
                                : 'bg-amber-50 text-amber-600'
                            }`}
                    >
                        {paymentData?.paymentStatus}
                    </span>
                </div>

                {/* Paid Amount Row */}
                <div className="flex items-center justify-between py-5 border-b border-gray-100">
                    <div className="flex items-center gap-2.5 text-gray-500 text-sm">
                        <Banknote className="w-4 h-4 text-gray-400" />
                        <span>Paid Amount</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900">
                        Rs. {paymentData?.paid?.toLocaleString() || 0}
                    </span>
                </div>

                {/* Clean Details List */}
                <div className="py-5 space-y-4 text-sm">
                    {/* Doctor Name */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-gray-500">
                            <Stethoscope className="w-4 h-4 text-gray-400" />
                            <span>Doctor</span>
                        </div>
                        <span className="font-medium text-gray-800">
                            {paymentData?.doctor?.fullName || 'N/A'}
                        </span>
                    </div>

                    {/* Session Type */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-gray-500">
                            <User className="w-4 h-4 text-gray-400" />
                            <span>Session Type</span>
                        </div>
                        <span className="font-medium text-gray-800 capitalize">
                            {paymentData?.forSession || 'N/A'}
                        </span>
                    </div>

                    {/* Payment Method (Cash vs Online with Account) */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-gray-500">
                            <CreditCard className="w-4 h-4 text-gray-400" />
                            <span>Payment Method</span>
                        </div>
                        <span className="font-medium text-gray-800 capitalize">
                            {getFormattedPaymentMethod()}
                        </span>
                    </div>

                    {/* Payment Date */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-gray-500">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span>Payment Date</span>
                        </div>
                        <span className="font-medium text-gray-800">
                            {formatDate(paymentData?.paymentDate)}
                        </span>
                    </div>
                </div>

                {/* Delete Button */}
                {
                    !showModal &&
                    <div className="mt-4">
                        <button
                            type="button"
                            onClick={() => setShowModal(true)}
                            className="w-full py-3.5 px-4 rounded-xl bg-red-50/80 hover:bg-red-100 border border-red-100 text-red-600 font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete Payment</span>
                        </button>
                    </div>
                }

                {
                    error?.length > 0 &&
                    <div>
                        <ErrorMessage
                            message={error}
                        />
                    </div>
                }


            </div>

            {/* Confirmation Pop-up Modal */}
            {showModal && (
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
                            onClick={() => handleConfirmYes()}
                            className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
                        >
                            Yes, Delete
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowModal(false)}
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

export default DeletePaymentCard;
