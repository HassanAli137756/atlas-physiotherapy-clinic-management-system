import mongoose from 'mongoose'
import { Expense } from '../../models/Expense.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const deleteExpense = asyncHandler(async (req, res) => {

    
    const expenseId = req?.body?.expenseId
    
    console.log("expenseId", expenseId)
    

    if(!expenseId)
    {
        throw new APIError(400, "Expense Id not provided.")
    }

    

    
    const DBExpense = await Expense.findById(new mongoose.Types.ObjectId(expenseId))


    if(!DBExpense?._id)
    {
        throw new APIError(400, "Expense does'nt exist in data base.")
    }

    await DBExpense.deleteOne({_id: expenseId})

    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully deleted expense", {msg: "delted successfully"} )
        )



})

export { deleteExpense }