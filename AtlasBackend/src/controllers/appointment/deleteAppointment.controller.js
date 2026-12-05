import { Appointment } from "../../models/Appointment.model.js";
import { Package } from "../../models/Package.model.js";
import { Payment } from "../../models/Payment.model.js";
import {APIError} from '../../utils/apiError.js'
import {APIResponse} from '../../utils/apiResponse.js'
import {asyncHandler} from '../../utils/asyncHander.js'



const deleteAppointment = asyncHandler( async (req, res) =>
{
    // ************************* FLOW *****************************
    /* 
    1. checking authentication
    2. checking is user authorized to cancel it
    3. checking is status is pending
    4. checking if cancellation time is present
    5. then cancell appointment or document will be deleted
    */

    const requester = req.user
    const appointmentId = req.params?.appointmentId
    let allowedDoctor = []

    if(!appointmentId)
    {
        throw new APIError(400, "Appointment refrence is not provided")
    }
    

    if(!requester._id || requester?.role == "patient")
    {
        throw new APIError(401, "User is not authorized to perform this action")
    }

    
    const appointment = await Appointment.findById(appointmentId)


    if(!appointment?._id)
    {
        throw new APIError(404, "Appointment is not exist")
    }

    if(appointment?.packageId)
    {
        const DBPackage = await Package.findById(appointment?.packageId)

        if(!DBPackage?._id)
        {
            throw new APIError(404, "Failed to find package from data base")
        }

        DBPackage.appointments = DBPackage.appointments.filter(field => !field?._id.equals(appointmentId))

        DBPackage.doneSessions = DBPackage.doneSessions - 1


        await DBPackage.save({validateBeforeSave: false})

    }

    if(!appointment?.packageId && appointment?.paymentId)
    {
        await Payment.deleteOne({_id: appointment?.paymentId})
    }




    await Appointment.deleteOne({_id: appointmentId})

    
    return res
    .status(200)
    .json(
        new APIResponse(200, "Appointment deleted successfully", {msg: "deleted appointment successfully"})
    )


})


export {deleteAppointment}