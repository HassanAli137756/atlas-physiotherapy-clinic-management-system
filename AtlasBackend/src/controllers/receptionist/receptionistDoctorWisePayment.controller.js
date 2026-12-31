
import { User } from "../../models/User.model.js";
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'


const receptionistDoctorWiesePayment = asyncHandler(async (req, res) => {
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


    let startingInput = new Date(starting).toLocaleDateString("en-CA");
    let endingInput = new Date(ending).toLocaleDateString("en-CA");

    let GeneralStartingDate = new Date(startingInput + "T00:00:00.000Z");
    let GeneralEndingDate = new Date(endingInput + "T23:59:59.999Z");




    console.log("GeneralStartingDate: ", starting, GeneralStartingDate);
    console.log("GeneralEndingDate: ", ending, GeneralEndingDate);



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
                                    onlineTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },

                                                                { $eq: ["$paymentWay", "online"] },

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
                                    cashTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentStatus", "paid"] },

                                                                { $eq: ["$paymentWay", "cash"] },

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
                                    onlineTotal:
                                    {
                                        $first: "$onlineTotal"
                                    },
                                    cashTotal:
                                    {
                                        $first: "$cashTotal"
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

                                    overAllOnlineTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentWay", "online"] },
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

                                    overAllCashTotal:
                                        [
                                            {
                                                $match:
                                                {
                                                    $expr: {
                                                        $and:
                                                            [
                                                                { $eq: ["$paymentWay", "cash"] },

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
                                    overAllTotal:
                                    {
                                        $first: "$overAllTotal"
                                    },
                                    overAllOnlineTotal:
                                    {
                                        $first: "$overAllOnlineTotal"
                                    },
                                    overAllCashTotal:
                                    {
                                        $first: "$overAllCashTotal"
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
                                    onlineTotal:
                                    {
                                        $first: "$onlineTotal"
                                    },
                                    cashTotal:
                                    {
                                        $first: "$cashTotal"
                                    },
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
            new APIResponse(200, "Successfully fetched doctor based payment details",
                paymentDetails[0])
        )



})

export { receptionistDoctorWiesePayment }