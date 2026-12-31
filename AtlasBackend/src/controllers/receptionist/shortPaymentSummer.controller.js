
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'
import { Payment } from "../../models/Payment.model.js";
import mongoose from 'mongoose';
import { Expense } from '../../models/Expense.model.js';


const shortPaymentSummery = asyncHandler(async (req, res) => {
    const requester = req.user




    if (!requester?._id) {
        throw new APIError(400, "Please provide requester and user doctor IDs")
    }




    const input = new Date().toLocaleDateString("en-CA")
    const now = new Date()


    let todayStartingDate = new Date(input + "T00:00:00.000Z");
    let todayEndingDate = new Date(input + "T23:59:59.999Z");
    let monthlyStartingDate = new Date(input + "T00:00:00.000Z");
    let monthlyEndingDate = new Date(input + "T23:59:59.999Z");


    monthlyStartingDate.setDate(1)
    monthlyEndingDate.setFullYear(now.getFullYear(), now.getMonth() + 1, 0)




    const monthlyDetials = await Payment.aggregate(
        [
            {
                $match:
                {
                    paymentDate:
                    {
                        $gte: monthlyStartingDate,

                        $lt: monthlyEndingDate
                    }
                }
            },
            {
                $facet:
                {

                    monthlyPaid:
                        [
                            {
                                $match:
                                {
                                    $expr: {
                                        $and:
                                            [
                                                { $eq: ["$paymentStatus", "paid"] },
                                            ]

                                    }
                                }
                            },
                            {
                                $group:
                                {
                                    _id: null,
                                    paidAmmount: { $sum: "$paid" }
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
                                    paidAmmount: { $sum: "$paid" }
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
                                    pendingAmmount: { $sum: "$payable" }
                                }
                            }
                        ]

                }
            },
            {
                $addFields:
                {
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






    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully fetched payment information in short.", monthlyDetials?.[0]
            ))



})

export { shortPaymentSummery }