import { Expense } from '../../models/Expense.model.js'
import { User } from '../../models/User.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const updateExpense = asyncHandler(async (req, res) => {

    const ammount= req?.body?.ammount
    const spendingDate= req?.body?.spendingDate
    const expenseType= req?.body?.expenseType
    const title= req?.body?.title
    const description= req?.body?.description
    const expenseId= req?.body?.expenseId
    
    

    if(!expenseId)
    {
        throw new APIError(400, "Expense Id not provided")
    }

    if(ammount && Number(ammount) <= 0)
    {
        throw new APIError(400, "Please provide a valid positive ammount")
    }


    console.log("req.body in updating expense: ", req.body);
    



    const DBExpense = await Expense.findById(expenseId)


    if(!DBExpense?._id)
    {
        throw new APIError(400, "Expense does'nt exist in data base.")
    }

    DBExpense.ammount = Number(ammount) || DBExpense?.ammount,
    DBExpense.spendingDate = spendingDate || DBExpense?.spendingDate
    DBExpense.expenseType = expenseType || DBExpense?.expenseType
    DBExpense.title = title || DBExpense?.title
    DBExpense.description = description


    DBExpense.save({validateBeforeSave: false})


    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully updated expense", DBExpense)
        )



})

export { updateExpense }