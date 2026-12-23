import { Expense } from '../../models/Expense.model.js'
import { User } from '../../models/User.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const addExpense = asyncHandler(async (req, res) => {
    
    const
    {
        ammount,
        spendingDate,
        expenseType,
        title,
    } = req?.body

    const description= req?.body?.description
    

    if ( !spendingDate?.trim() || !expenseType?.trim() || !title?.trim()) {
        throw new APIError(400, "Please provide patient name and cell number")
    }

    if(!ammount || Number(ammount) <= 0)
    {
        throw new APIError(400, "Please provide a valid positive ammount")
    }



    const expense = await Expense.create(
    {
        ammount: Number(ammount),
        spendingDate,
        expenseType,
        title,
        description
    }
    )



    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully added expense", expense)
        )



})

export { addExpense }