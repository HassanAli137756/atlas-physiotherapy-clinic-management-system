
import mongoose from "mongoose";
import { User } from "../../models/User.model.js";
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'
import { Appointment } from "../../models/Appointment.model.js";


const patientPaymentDetails = asyncHandler(async (req, res) => {
    const requester = req.user
    const userProfileId = req.body?.userProfileId


    if (!requester?._id || !userProfileId) {
        throw new APIError(400, "Please provide requester and user profile IDs")
    }

    const homeData = await Appointment.aggregate(
        [
            {
                $match: {
                    userProfileId: new mongoose.Types.ObjectId(userProfileId),
                }
            },
            {
                $lookup:
                {
                    from: "users",
                    localField: "doctor",
                    foreignField: "_id",
                    as: "doctor",

                    pipeline:
                        [

                            {
                                $project:
                                {
                                    fullName: 1,
                                    avatar: 1
                                }
                            }
                        ]
                }
            },
            {
                $addFields:
                {
                    doctor:
                    {
                        $first: "$doctor"
                    }
                }
            },
            {
                $facet:
                {
                    pendingAppointments:
                        [
                            {
                                $match:
                                {
                                    $expr:
                                    {
                                        $eq: ["$paymentStatus", "pending"]
                                    }
                                }
                            }
                        ],
                    doneAppointments:
                        [
                            {
                                $match:
                                {
                                    $expr:
                                    {
                                        $eq: ["$status", "done"]
                                    }
                                }
                            }
                        ],
                    paidPayments:
                        [
                            {
                                $match:
                                {
                                    $expr:
                                    {
                                        $eq: ["$paymentStatus", "paid"],
                                    }
                                }
                            },
                            {
                                $group:
                                {
                                    _id: null,
                                    paidAmount: { $sum: "$paymentSection.paid" } || 0
                                }
                            }
                        ],
                    pendingPayments:
                        [
                            {
                                $match:
                                {
                                    $expr:
                                    {
                                        $eq: ["$paymentStatus", "pending"],
                                    }
                                }
                            },
                            {
                                $group:
                                {
                                    _id: null,
                                    pendingAmount: { $sum: "$paymentSection.payable" } || 0
                                }
                            }
                        ],
                }
            },

            {
                $addFields:
                {
                    doneAppointmentsCounts:
                    {
                        $size: "$doneAppointments"
                    },
                    paidPayments:
                    {
                        $first: "$paidPayments"
                    },
                    pendingPayments:
                    {
                        $first: "$pendingPayments"
                    },
                }
            },

            {
                $project:
                {
                    pendingAppointments: 1,
                    doneAppointmentsCounts: 1,
                    pendingPayments: 1,
                    paidPayments: 1,
                }
            }
        ]
    )

    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully fetched payment information in details.", homeData[0])
        )



})

export { patientPaymentDetails }