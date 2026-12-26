
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'
import { Payment } from "../../models/Payment.model.js";
import mongoose from 'mongoose';
import { Expense } from '../../models/Expense.model.js';


const receptionistPaymentDetails = asyncHandler(async (req, res) => {
    const requester = req.user
    const
        {
            starting,
            ending
        } = req?.body

    const name = req?.body?.name
    const email = req?.body?.email
    const cellNo= req?.body?.cellNo
    const doctor = req?.body?.doctor
    const forSession = req?.body?.forSession
    const paymentStatus = req?.body?.paymentStatus
    const paymentWay = req?.body?.paymentWay
    const paymentAccount = req?.body?.paymentAccount
    const userProfileId = req?.body?.userProfileId

    


    if (!requester?._id) {
        throw new APIError(400, "Please provide requester and user doctor IDs")
    }

    if (!ending || !starting) {
        throw new APIError(400, "Please provide starting and ending dates")
    }

    const options = {}


    if( (name?.trim || email?.trim  || cellNo?.trim) && requester?.role !== "patient"  )
    {
        console.log("YES FIELDS ARE PROVIDED");
        

        if(name?.length > 0)
        {
            options["generalPatientInfo.patientName"] = {$regex: name?.trim(), $options: "i"}
        }

        if(email?.length > 0)
        {
            options["generalPatientInfo.email"] = {$regex: email?.trim(), $options: "i"} 
        }

        if(cellNo?.length > 0)
        {
            options["generalPatientInfo.cellNo"] = {$regex: cellNo?.trim(), $options: "i"} 
        }

    }

    if(doctor?.length > 0)
    {
        options.doctor = new mongoose.Types.ObjectId(doctor)
    }

    if(forSession?.length > 0)
    {
        options.forSession = forSession?.trim()
    }

    if(paymentWay?.length > 0)
    {
        options.paymentWay = paymentWay?.trim()
    }

    if(paymentAccount?.length > 0 && paymentWay == "online")
    {
        options.paymentAccount = paymentAccount?.trim()
    }

    if(userProfileId?.length > 0)
    {
        options.userProfile = userProfileId
    }

    if(paymentStatus?.length > 0)
    {
        options.paymentStatus = paymentStatus?.trim()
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


    monthlyStartingDate.setDate(1)
    monthlyEndingDate.setFullYear(now.getFullYear(), now.getMonth() + 1, 0)


    console.log("todayStarting: ", todayStartingDate);
    console.log("todayEndingDate: ", todayEndingDate);
    console.log("GeneralStartingDate: ", starting, GeneralStartingDate);
    console.log("GeneralEndingDate: ", ending, GeneralEndingDate);
    console.log("monthlyStartingDate: ", input, monthlyStartingDate);
    console.log("monthlyEndingDate: ", monthlyEndingDate);
    console.log("options: ", options);



    const paymentDetails = await Payment.aggregate(
        [
            {
                $match: options
            },
            {
                $lookup:
                {
                    from: "users",
                    foreignField: "_id",
                    localField: "doctor",
                    as: "doctor",
                    pipeline:
                    [
                        {
                            $project:
                            {
                                avatar: 1,
                                fullName: 1,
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
                $lookup:
                {
                    from: "profiles",
                    foreignField: "_id",
                    localField: "userProfile",
                    as: "userProfile",
                    pipeline:
                    [
                        {
                            $project:
                            {
                                name: 1,
                                cellNo: 1,
                            }
                        }
                    ]
                }
            },
            {
                $addFields:
                {
                    userProfile:
                    {
                        $first: "$userProfile"
                    }
                }
            },
            {
                $facet:
                {


                    /* 1 */
                    paymentDocs:
                        [
                            {
                                $match:
                                {
                                    $expr: {
                                        $and:
                                            [

                                                { $gte: ["$paymentDate", GeneralStartingDate] },

                                                { $lt: ["$paymentDate", GeneralEndingDate] }
                                            ]

                                    }
                                }
                            }
                        ],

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

                    overAllOnlineTotal:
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
                    overAllCashTotal:
                    {
                        $first: "$overAllCashTotal"
                    },
                    overAllOnlineTotal:
                    {
                        $first: "$overAllOnlineTotal"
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
            }

        ]
    )

    const expenseDetails = await Expense.aggregate(
    [
        {
                $match:
                {
                    "spendingDate":
                    {
                        $gte: GeneralStartingDate,
                        $lt: GeneralEndingDate,
                    }
                }
            },
            
        {
            $group:
            {
                _id: null,
                ammount: {$sum: "$ammount"}
            }
        },
       
    ]
    )





    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully fetched payment details",
                {...paymentDetails[0], expenses: expenseDetails?.[0]})
        )



})

export { receptionistPaymentDetails }