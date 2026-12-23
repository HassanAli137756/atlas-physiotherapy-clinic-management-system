import { Expense } from '../../models/Expense.model.js'
import { User } from '../../models/User.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const expenseSearcher = asyncHandler(async (req, res) => {

    const startingDate = req?.body?.startingDate
    const endingDate = req?.body?.endingDate
    const expenseType= req?.body?.expenseType
    const title= req?.body?.title
    const description= req?.body?.description
    
    const options = {}


    if(!startingDate || !endingDate )
    {
        throw new APIError(400, "Please provide starting and ending dates")
    }


    if(expenseType?.length > 0)
    {
        options["expenseType"] = expenseType?.trim()
    }
    
    if(description?.length > 0)
    {
        options["description"] = {$regex: description?.trim(), $options: "i"}
    }
    
    if(title?.length > 0)
    {
        options["title"] = {$regex: title?.trim(), $options: "i"}
    }
    

    


    let GeneralStartingDate = new Date(startingDate + "T00:00:00.000Z");
    let GeneralEndingDate = new Date(endingDate + "T23:59:59.999Z");


    options["spendingDate"] =
    {
        $gte: GeneralStartingDate,
        $lt: GeneralEndingDate,
    }


    console.log("options", options)

    const DBExpenses = await Expense.aggregate(
    [
        {
            $match:
            {
                ...options
            }
        },
        {
                $facet:
                {


                    /* 1 */
                    expenseDocs:
                        [
                            {
                                $match:
                                {
                                    
                                }
                            }
                        ],

                    overAllTotal:
                        [
                            {
                                $match:
                                {
                                    
                                }
                            },
                            {
                                $group:
                                {
                                    _id: null,
                                    ammount: { $sum: "$ammount" }
                                }
                            }
                        ],

                    /* 1 */
                    clinicalTotal:
                        [
                            {
                                $match:
                                {
                                    $expr: {
                                        $and:
                                            [
                                                { $eq: ["$expenseType", "clinical"] },

                                            ]

                                    }
                                }
                            },
                            {
                                $group:
                                {
                                    _id: null,
                                    ammount: { $sum: "$ammount" }
                                }
                            }
                        ],
                    nonClinicalTotal:
                        [
                            {
                                $match:
                                {
                                    $expr: {
                                        $and:
                                            [
                                                { $eq: ["$expenseType", "nonClinical"] },

                                            ]

                                    }
                                }
                            },
                            {
                                $group:
                                {
                                    _id: null,
                                    ammount: { $sum: "$ammount" }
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
                clinicalTotal:
                {
                    $first: "$clinicalTotal"
                },
                nonClinicalTotal:
                {
                    $first: "$nonClinicalTotal"
                },
            }
        }
    ]
    )

    
    

    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully fetched expenses", DBExpenses?.[0])
        )



})

export { expenseSearcher }