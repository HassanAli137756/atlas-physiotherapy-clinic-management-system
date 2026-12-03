import { Package } from '../../models/Package.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'


const getPackageDetails = asyncHandler(async (req, res) =>
{
    const packageId = req?.params?.packageId
    const requesterRole = req?.user?.role

    if(!requesterRole || requesterRole === "patient")
    {
        throw new APIError(403, "You are not allowed to hit this API")
    }

    if(!packageId)
    {
        throw new APIError(403, "Package refrence is not provided")
    }

    const DBPackage = await Package
    .findById(packageId)
    .populate("userProfile")
    .populate("doctor", "fullName avatar")
    .populate("payments", "paymentStatus paymentWay packageId payable  paid paymentDate demandingDate")
    .populate("appointments")
    .populate({
        path: "appointments",
        populate: {
            path: "paymentId",
        }
    })


    
    if(!DBPackage?._id)
    {
        throw new APIError(403, "Failed to find package from data base")
    }


    return res
    .status(200)
    .json(
        new APIResponse(200, "Successfully fetched package details", DBPackage)
    )

    
})


export {getPackageDetails}