import React, { useState, useEffect } from "react"
import {
    UserRound,
    Stethoscope,
    CalendarDays,
    Clock3,
    Activity,
    CheckCircle2,
    XCircle,
    Trash2,
    CalendarCheck,
} from "lucide-react";

import { Loading } from "../../utils/Loading";
import { useAxios } from "../../useAxios";
import { useLocation, useNavigate } from "react-router-dom";
import { ScreenBlankError } from "../../utils/ScreenBlankError";
import { ErrorMessage } from "../../utils/ErrorMessage";
import { CustomButton } from "../../utils/CustomButton";

const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const statusStyles = {
    done: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    cancelled: "bg-red-50 text-red-700",
};

const statusIcons = {
    done: CheckCircle2,
    pending: Clock3,
    cancelled: XCircle,
};


const DeleteAppointment = () => {

    const [deleteClicked, setDeleteClicked] = useState(false)
    let { data, error, loading, request, setError, setData, setLoading } = useAxios();
    const [msg, setMsg] = useState("")
    const {state} = useLocation()
    const navigate = useNavigate();


    const session = state?.appointmentDetails
    const navigatingPath = state?.path

    console.log("state in delete appointment: ", state)


    const removeMsg = (isNavigate=false) =>
    {
        setTimeout(() => {
            setMsg("")
            if(isNavigate)
            {
                navigate( navigatingPath || "/appointment-searcher")
            }
        }, 1500);
    }

    const deleteAppointment = async () => {

        if (!session?.appointmentId) {
            setError("AppointmentId not provide")
            return;
        }


        await request(`/appointments/delete-appointment/${session?.appointmentId}`, "delete")

    }



    const StatusIcon = statusIcons[session.status] || Clock3;




    useEffect(() => {

        if(!session?.appointmentId)
        {
            setMsg(data?.message || "Operation completed successfully.")
        }


        if (!loading && data) {
            setMsg("Appointment deleted successfully")
            removeMsg(true)
        }


    }, [data])

    return (
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 space-y-5">

            {deleteClicked && (
                <div className="absolute inset-0 z-50  flex items-center justify-center bg-white/70 ">
                    <div className="flex items-center justify-center">

                        <div className=" grid relative gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

                            <p className=" text-red-500 ">
                                Are you sure you want to delete this payment.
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
                                    onClick={() => (setDeleteClicked(false), deleteAppointment())}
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

            {loading &&
                (
                    <Loading/>
                )}


            {msg?.length > 0 && (
                <div>
                    <ScreenBlankError
                    msg={msg}
                    />
                </div>
            )}

            {/* Header */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                {
                    session?.isPackageSession &&
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-800">
                                Session #{session.sessionNumber}
                            </span>

                            <span className="text-xs text-gray-400">
                                / {session.totalSessions}
                            </span>
                        </div>

                        <p className="text-xs text-gray-500 mt-1">
                            Package Session
                        </p>
                    </div>
                }

                <span className={`flex items-center gap-1.5 w-fit px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${statusStyles[session.status] || "bg-gray-100 text-gray-600"
                    }`}>
                    <StatusIcon size={14} />
                    {session.treatmentStatus}
                </span>

            </div>

            {/* Patient & Doctor */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Patient */}

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                        <UserRound size={19} />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs text-gray-500">
                            Patient
                        </p>
                        <p className="text-sm font-semibold text-gray-800 truncate mt-0.5">
                            {session?.fullName || "N/A"}
                        </p>
                    </div>
                </div>

                {/* Doctor */}

                <div className="flex items-center gap-3">
                    {session.doctor?.avatar ? (
                        <img
                            src={session.doctor.avatar}
                            alt={session.doctor.fullName}
                            className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
                            <Stethoscope size={19} />
                        </div>
                    )}

                    <div className="min-w-0">
                        <p className="text-xs text-gray-500">
                            Assigned Doctor
                        </p>
                        <p className="text-sm font-semibold text-gray-800 truncate mt-0.5">
                            {session.doctor?.fullName || "N/A"}
                        </p>
                    </div>
                </div>

            </div>

            {/* Session Details */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    <CalendarDays size={18} className="text-emerald-700 shrink-0" />

                    <div>
                        <p className="text-xs text-gray-500">
                            Appointment Date
                        </p>
                        <p className="text-sm font-medium text-gray-800 mt-0.5">
                            {formatDate(session?.date)}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    <Clock3 size={18} className="text-emerald-700 shrink-0" />

                    <div>
                        <p className="text-xs text-gray-500">
                            Appointment Time
                        </p>
                        <p className="text-sm font-medium text-gray-800 mt-0.5">
                            {session?.time || "N/A"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    <Activity size={18} className="text-emerald-700 shrink-0" />

                    <div>
                        <p className="text-xs text-gray-500">
                            Session Type
                        </p>
                        <p className="text-sm font-medium text-gray-800 capitalize mt-0.5">
                            {session.forSession || "N/A"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    <CalendarCheck size={18} className="text-emerald-700 shrink-0" />

                    <div>
                        <p className="text-xs text-gray-500">
                            Booking Date
                        </p>
                        <p className="text-sm font-medium text-gray-800 mt-0.5">
                            {formatDate(session.createdAt)}
                        </p>
                    </div>
                </div>

            </div>

            <br />
            {
                error?.length > 0 &&
                <ErrorMessage message={error} />
            }

            {/* Action Buttons */}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">


                {
                    navigatingPath &&
                    <button
                    type="button"
                    onClick={() => navigate(navigatingPath)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-amber-200 text-amber-700 hover:bg-amber-50 text-sm font-medium transition-colors"
                >
                    <XCircle size={16} />
                    Cancel
                </button>
                }

                <button
                    type="button"
                    onClick={() => setDeleteClicked(true)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm font-medium transition-colors"
                >
                    <Trash2 size={16} />
                    Delete
                </button>

            </div>

        </div>
    );
};

export { DeleteAppointment };
