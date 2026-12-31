
import mongoose from "mongoose";
import { User } from "../../models/User.model.js";
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'
import { Appointment } from "../../models/Appointment.model.js";
import { Payment } from "../../models/Payment.model.js";


const receptionistAppointmentDetails = asyncHandler(async (req, res) => {
    const requester = req.user


    

    if (!requester?._id) {
        throw new APIError(400, "Please provide requester Id")
    }

    const present = new Date()

    const today = new Date(present).toISOString().slice(0, 10);

    let input = new Date().toLocaleDateString("en-CA");

    let startingDate = new Date(input + "T00:00:00.000Z");

    let endingDate = new Date(input + "T23:59:59.999Z");

    console.log("Starting:", startingDate);

    console.log("Ending:", endingDate);


    const paymentData = await Payment.aggregate(
            [
                {
                    $match: {
                    "paymentDate": {
                            $gte: startingDate,
                            $lt: endingDate
                    },
                    "paymentStatus": "pending"
                }

            },
            {
                $group:
                {
                    _id: null,
                    pendingAmount: { $sum: "$payable" }
                }
            }
        ]
        )

    const homeData = await Appointment.aggregate(
        [
            {
                $match: {
                    "times.date": {
                        $gte: startingDate,
                        $lt: endingDate
                    }
                }

            },
            {
                $lookup:
                {
                    from: "payments",
                    localField: "paymentId",
                    foreignField: "_id",
                    as: "paymentId",

                    pipeline:
                        [

                            {
                                $project:
                                {
                                    paid: 1,
                                    paymentStatus: 1,
                                    isPackagePayment: 1,
                                }
                            }
                        ]
                }
            },
            {
                $addFields:
                {
                    paymentId:
                    {
                        $first: "$paymentId"
                    }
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
                    allAppointments:
                        [
                            {
                                $match:
                                {
                                    "times.date": {
                                        $gte: startingDate,
                                        $lt: endingDate
                                    }
                                }
                            }
                        ],
                    pendingAppointments:
                        [
                            {
                                $match:
                                {
                                    $expr:
                                    {
                                        $eq: ["$status", "pending"]
                                    }
                                }
                            }
                        ],
                }
            },

            {
                $addFields:
                {
                    totalAppointmentCounts:
                    {
                        $size: "$allAppointments"
                    },
                    pendingAppointmentCounts:
                    {
                        $size: "$pendingAppointments"
                    },
                }
            },

            {
                $project:
                {
                    allAppointments: 1,
                    totalAppointmentCounts: 1,
                    pendingAppointmentCounts: 1
                }
            }
        ]
    )

    console.log("paymentData", JSON.stringify(paymentData));
    

    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully fetched home information in details", {homeData : homeData[0], paymentData: paymentData[0]})
        )



})

export { receptionistAppointmentDetails }