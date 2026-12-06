import { Appointment } from "../../models/Appointment.model.js";
import { Package } from "../../models/Package.model.js";
import { Payment } from "../../models/Payment.model.js";
import {APIError} from '../../utils/apiError.js'
import {APIResponse} from '../../utils/apiResponse.js'
import {asyncHandler} from '../../utils/asyncHander.js'



const deletePackage = asyncHandler( async (req, res) =>
{

    const requester = req.user
    const packageId = req.params?.packageId

    if(!packageId)
    {
        throw new APIError(400, "Package refrence is not provided")
    }
    

    if(!requester._id || requester?.role == "patient")
    {
        throw new APIError(401, "User is not authorized to perform this action")
    }

    
    const DBPackage = await Package.findById(packageId)


    if(!DBPackage?._id)
    {
        throw new APIError(404, "Package is not exist in data base.")
    }

    if(DBPackage?.appointments?.length > 0)
    {
        await Appointment.deleteMany({packageId: packageId})

    }


    if(DBPackage?.payments?.length > 0)
    {
        await Payment.deleteMany({packageId: packageId})

    }




    await Package.deleteOne({_id: packageId})

    
    return res
    .status(200)
    .json(
        new APIResponse(200, "Package deleted successfully", {msg: "deleted package successfully"})
    )


})


export {deletePackage}