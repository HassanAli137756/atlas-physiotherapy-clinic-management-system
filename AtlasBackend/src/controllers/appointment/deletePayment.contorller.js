import { Appointment } from "../../models/Appointment.model.js";
import { Package } from "../../models/Package.model.js";
import { Payment } from "../../models/Payment.model.js";
import {APIError} from '../../utils/apiError.js'
import {APIResponse} from '../../utils/apiResponse.js'
import {asyncHandler} from '../../utils/asyncHander.js'



const deletePayment = asyncHandler( async (req, res) =>
{
    

    const paymentId = req.body?.paymentId

    
    if(!paymentId)
    {
        throw new APIError(400, "Payment refrence is not provided")
    }
    
    
    const payment = await Payment.findById(paymentId)


    if(!payment?._id)
    {
        throw new APIError(404, "Payment does'nt exist in data base")
    }

    if(payment?.packageId)
    {
        const DBPackage = await Package.findById(payment?.packageId)

        if (DBPackage?._id) {
            throw new APIError(404, "This is a package payment go in package details to delete this payment")
        }

    }

    if(payment?.appointmentId)
    {
        const DBAppointment = await Appointment.findById(payment?.appointmentId)

        if (DBAppointment?._id) {
            throw new APIError(404, "This payment is related with an appointment delete relvent appointment this payment will automatically delete.")
        }

    }

    


    await Payment.deleteOne({_id: paymentId})

    
    return res
    .status(200)
    .json(
        new APIResponse(200, "Payment deleted successfully", {msg: "deleted payment successfully"})
    )


})


export {deletePayment}