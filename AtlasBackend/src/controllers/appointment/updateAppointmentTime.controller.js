import { Appointment } from "../../models/Appointment.model.js";
import { Payment } from "../../models/Payment.model.js";
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const updateAppointmentTime = asyncHandler(async (req, res) => {
    const time = req?.body?.time
    const date = req?.body?.date
    const doctor = req?.body?.doctor
    const appointmentId = req?.body?.appointmentId


    const requester = req.user



    if (!appointmentId) {
        throw new APIError(400, "Appointment refrence is not provided")
    }


    if (!requester?._id) {
        throw new APIError(401, "User is not authorized to perform this action")
    }




    if (!time || !date) {
        throw new APIError(401, "Please provide both time and date field to update")
    }

    const input = new Date(date).toLocaleDateString("en-CA");
    const startingDate = new Date(input + "T00:00:00.000Z");
    const endingDate = new Date(input + "T23:59:59.999Z");


    const appointment = await Appointment.findById(appointmentId).populate("userProfileId")



    if (!appointment?._id) {
        throw new APIError(404, "Appointment is not exist")
    }




    const existingBooking = await Appointment.find(
        {
            "times.date":
            {
                $gte: startingDate,
                $lt: endingDate,
            },
            'userProfileId': appointment?.userProfileId,
            "forSession": appointment?.forSession
        }
    )

    console.log("ids: ", existingBooking?.[0]?._id, appointment?._id);

    if (
        (
            existingBooking?.length > 1
        ) || 
        (
            existingBooking?.length > 0 && 
            !existingBooking?.[0]?._id.equals(appointment?._id)
        )) {
        throw new APIError(400, "Already has an appointment with same session on this date.")

    }





    

    if (requester?.role == "patient") {
        throw new APIError(401, `You are not allowed to update this appointment`)
    }


    if(
        doctor && 
        !appointment?.doctor.equals(doctor) && 
        !appointment?.isPackageSession &&
        appointment?.paymentId
    )
    {
        await Payment.findByIdAndUpdate(
        {
            _id: appointment?.paymentId
        }, 
        {
            doctor: doctor
        }
        )
    }





    appointment.times.time = time || appointment.times.time
    appointment.times.date = date || appointment.times.date
    appointment.doctor = doctor || appointment.doctor






    await appointment.save({ validateBeforSave: false })



    return res
        .status(200)
        .json(
            new APIResponse(200, "Appointment times updated successfully.", appointment)
        )




})

export { updateAppointmentTime }