
import mongoose from "mongoose";
import { User } from "../../models/User.model.js";
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'
import { Appointment } from "../../models/Appointment.model.js";

let password = "k#9!mX7$QzR4&pL9*vW2@tB6^yN1(uC8)mZ3_qA5+xK0=jF7~hD4[gE2]sP8{iO9}"

const receptionistPaymentDetails = asyncHandler(async (req, res) => {
    const requester = req.user
    const
        {
            starting,
            ending
        } = req?.body




    if (!requester?._id) {
        throw new APIError(400, "Please provide requester and user doctor IDs")
    }

    if (!ending || !starting) {
        throw new APIError(400, "Please provide starting and ending dates")
    }

    const input = new Date().toLocaleDateString("en-CA")
    const now = new Date()

    let startingInput = new Date(starting).toLocaleDateString("en-CA");
    let endingInput = new Date(ending).toLocaleDateString("en-CA");

    let GeneralStartingDate = new Date(startingInput + "T00:00:00.000Z");
    let GeneralEndingDate = new Date(endingInput + "T23:59:59.999Z");
    let todayStartingDate = new Date(input + "T00:00:00.000Z");
    let todayEndingDate = new Date(input + "T23:59:59.999Z");
    let monthlyStartingDate = new Date(input + "T00:00:00.000Z");
    let monthlyEndingDate = new Date(input + "T23:59:59.999Z");


    monthlyStartingDate.setDate(0)
    monthlyEndingDate.setFullYear(now.getFullYear(), now.getMonth() + 1, 0)


    console.log("todayStarting: ", todayStartingDate);
    console.log("todayEndingDate: ", todayEndingDate);
    console.log("GeneralStartingDate: ", starting, GeneralStartingDate);
    console.log("GeneralEndingDate: ", ending, GeneralEndingDate);
    console.log("monthlyStartingDate: ", monthlyStartingDate);
    console.log("monthlyEndingDate: ", monthlyEndingDate);
    console.log("endingInput: ", new Date("31/10/26"), ending);



    const paymentDetails = await User.aggregate(
        [
            {
                $match:
                {
                    role: "doctor"
                }

            },
            {
                $project:
                {
                    userName: 1,
                    fullName: 1,
                    avatar: 1,

                }
            },
            {
                $lookup:
                {
                    from: "payments",
                    let: { doctorId: "$_id" },
                    pipeline:
                        [
                            {
                                $match:
                                {
                                    $expr: {
                                        $and:
                                            [
                                                { $eq: ["$doctor", "$$doctorId"] },
                                            ]
                                    }
                                }
                            },
                            {
                                $facet:
                                {
                                    /* 1 */
                                    netTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    physioTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },
                                                                { $eq: ["$forSession", "physiotherapy"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    dryNeedlingTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },
                                                                { $eq: ["$forSession", "dryNeedling"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount:
                                                    {
                                                        $sum:
                                                        {
                                                            $ifNull: ["$paid", 0]
                                                        }
                                                    }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    checkUpTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },
                                                                { $eq: ["$forSession", "checkUp"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    cuppingTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },
                                                                { $eq: ["$forSession", "cupping"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                }
                            },
                            {
                                $addFields:
                                {
                                    netTotal:
                                    {
                                        $first: "$netTotal"
                                    },
                                    physioTotal:
                                    {
                                        $first: "$physioTotal"
                                    },
                                    dryNeedlingTotal:
                                    {
                                        $first: "$dryNeedlingTotal"
                                    },
                                    checkUpTotal:
                                    {
                                        $first: "$checkUpTotal"
                                    },
                                    cuppingTotal:
                                    {
                                        $first: "$cuppingTotal"
                                    },
                                }
                            },

                        ],
                    as: "doctorPayments"
                }
            },
            {
                $addFields:
                {
                    doctorPayments:
                    {
                        $first: "$doctorPayments"
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    doctorsDetails: {
                        $push: "$$ROOT"
                    }
                }
            },
            {
                $lookup:
                {
                    from: "payments",
                    pipeline:
                        [
                            {
                                $match: {}
                            },
                            {
                                $facet:
                                {
                                    /* 1 */
                                    overAllTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    physioTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },

                                                                { $eq: ["$forSession", "physiotherapy"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    dryNeedlingTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },
                                                                { $eq: ["$forSession", "dryNeedling"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount:
                                                    {
                                                        $sum:
                                                        {
                                                            $ifNull: ["$paid", 0]
                                                        }
                                                    }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    checkUpTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },
                                                                { $eq: ["$forSession", "checkUp"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                    /* 1 */
                                    cuppingTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },
                                                                { $eq: ["$forSession", "cupping"] },

                                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],

                                    monthlyPaid:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },

                                                                { $gte: ["$paymentDate", monthlyStartingDate] },

                                                                { $lt: ["$paymentDate", monthlyEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],
                                    todaysPaid:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },

                                                                { $gte: ["$paymentDate", todayStartingDate] },

                                                                { $lt: ["$paymentDate", todayEndingDate] }
                                                            ]

                                                    }
                                                }
                                            },
                                            {
                                                $group:
                                                {
                                                    _id: null,
                                                    paidAmount: { $sum: "$paid" }
                                                }
                                            }
                                        ],
                                    todayPendingPayment:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "pending"] },

                                                                { $gte: ["$paymentDate", todayStartingDate] },

                                                                { $lt: ["$paymentDate", todayEndingDate] }
                                                            ]

                                                    }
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

                                }
                            },
                            {
                                $addFields:
                                {
                                    overAllTotal:
                                    {
                                        $first: "$overAllTotal"
                                    },
                                    physioTotal:
                                    {
                                        $first: "$physioTotal"
                                    },
                                    cuppingTotal:
                                    {
                                        $first: "$cuppingTotal"
                                    },
                                    dryNeedlingTotal:
                                    {
                                        $first: "$dryNeedlingTotal"
                                    },
                                    checkUpTotal:
                                    {
                                        $first: "$checkUpTotal"
                                    },
                                    monthlyPaid:
                                    {
                                        $first: "$monthlyPaid"
                                    },
                                    todaysPaid:
                                    {
                                        $first: "$todaysPaid"
                                    },
                                    todayPendingPayment:
                                    {
                                        $first: "$todayPendingPayment"
                                    }
                                }
                            },
                        ],
                    as: "otherData"
                }
            },
            {
                $addFields:
                {
                    otherData:
                    {
                        $first: "$otherData"
                    }
                }
            },

        ]
    )





    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully fetched payment details",
                paymentDetails[0])
        )



})

export { receptionistPaymentDetails }