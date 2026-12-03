import { Package } from '../../models/Package.model.js'
import { Payment } from '../../models/Payment.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const deletePackagePayment = asyncHandler(async (req, res) => {


    const
    {
        paymentId
    }
    = req.body

    const requester = req?.user

    
    if (!requester?._id || requester?.role == "patient") {
        throw new APIError(404, "You are not allowed to hit this API.")
    }
    
    if (!paymentId) {
        throw new APIError(404, "Payment id is not provided")
    }



    const DBPayment = await Payment.findById(paymentId)

    
    if (!DBPayment?._id) {
        throw new APIError(404, "Payment does'nt exist in data base.")
    }


    const DBPackage = await Package.findById(DBPayment?.packageId).populate("payments")


    if (!DBPackage?._id) {
        throw new APIError(404, "Failed to find crosspend package from data base.")
    }


    DBPackage.payments = DBPackage.payments.filter(pay => !pay?._id?.equals(paymentId))


    let totalPaid = 0

    DBPackage.payments.map(pay => totalPaid += Number(pay.paid))


    if (totalPaid == 0) {
        DBPackage.paymentStatus = "pending"
    }
    else if (totalPaid > 0 && totalPaid < DBPackage.payable) {
        DBPackage.paymentStatus = "partial"
    }

    await DBPackage.save({ validateBeforeSave: false })


    await Payment.deleteOne({_id: paymentId})

    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully deleted payment from database and package", DBPackage)
        )



})

export { deletePackagePayment }