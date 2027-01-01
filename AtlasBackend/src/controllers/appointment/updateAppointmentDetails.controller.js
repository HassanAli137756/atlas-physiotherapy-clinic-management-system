import { Appointment } from "../../models/Appointment.model.js";
import { Payment } from "../../models/Payment.model.js";
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const updatingAppointmentDetails = asyncHandler(async (req, res) => {
    const patientName = req?.body?.patientName
    const email = req?.body?.email
    const cellNo = req?.body?.cellNo
    const forSession = req?.body?.forSession
    const diagnoses = req?.body?.diagnoses
    const paymentStatus = req?.body?.paymentStatus
    const treatmentStatus = req?.body?.treatmentStatus
    const appointmentId = req?.body?.appointmentId
    const sessionNumber = req?.body?.sessionNumber
    const paymentAccount = req?.body?.paymentAccount
    const appointmentComment = req?.body?.appointmentComment


    const paid = req?.body?.paid
    const payable = req?.body?.payable
    const paymentWay = req?.body?.paymentWay
    const paymentDate = req?.body?.paymentDate
    const demandingDate = req?.body?.demandingDate
    const paymentComment = req?.body?.paymentComment



    const requester = req.user

    console.log("Body: ", paymentDate);


    if (!appointmentId) {
        throw new APIError(400, "Appointment refrence is not provided")
    }


    if (!requester?._id) {
        throw new APIError(401, "User is not authorized to perform this action")
    }




    if (
        [
            paymentDate,
            demandingDate,
            patientName,
            email,
            cellNo,
            forSession,
            diagnoses,
            paymentStatus,
            treatmentStatus,
            paid,
            payable,
        ].every(field => !field)
    ) {
        throw new APIError(401, "Please provide atleast one field to update")
    }




    const appointment = await Appointment.findById(appointmentId)
    .populate("userProfileId")



    if (!appointment?._id) {
        throw new APIError(404, "Appointment is not exist")
    }


    if (requester?.role == "patient" && requester?._id !== appointment.createdBy.toString()) {
        throw new APIError(401, `You are not allowed to update this appointment`)
    }

    if ((requester?.role == "patient" && requester?._id == appointment.createdBy.toString()) && !(appointment.times.timeOfUpdation > Date.now())) {
        throw new APIError(401, `There is no more time left to update this appointment`)
    }


    if ((paymentStatus || treatmentStatus || paid || payable) && requester?.role == "patient") {
        throw new APIError(401, "You are not allowed to update this field of appointment 3")
    }

    if ((paymentStatus || treatmentStatus || paid || payable) && (requester?.role !== "receptionist" && requester?.role !== "patient" && requester?._id !== appointment?.doctor.toString())) {
        throw new APIError(401, "You are not allowed to update this field of appointment 4")
    }

    console.log("requesterId: ", requester?._id);
    console.log("doctorId: ", appointment?.doctor);



    if (!appointment?.isPackageSession && !appointment?.packageId && appointment?.paymentId) {
        
        const DBPayment = await Payment.findById(appointment?.paymentId)

        if (!DBPayment._id) {
            throw new APIError(404, "Payment does'nt exist in data base")
        }

        const paymentPaid = Number(paid) === 0 ? Number(paid) : (Number(paid) || DBPayment?.paid)
        const paymentPayable = Number(payable) === 0 ? Number(payable) : (Number(payable) || DBPayment?.payable)



        if (paymentPaid > paymentPayable) {
            throw new APIError(400, "Paid ammount can't be greater than payable ammount.")
        }

        DBPayment.payable = paymentPayable
        DBPayment.paid = paymentPaid
        DBPayment.paymentStatus = paymentPaid >= paymentPayable ? "paid" : "pending"
        DBPayment.paymentDate = paymentDate ? new Date(paymentDate) : DBPayment.paymentDate
        DBPayment.demandingDate = demandingDate ? new Date(demandingDate) : DBPayment.demandingDate
        DBPayment.paymentWay = paymentWay || DBPayment.paymentWay
        DBPayment.forSession = forSession || DBPayment.forSession
        DBPayment.comment = paymentComment || DBPayment.comment
        DBPayment.paymentAccount = paymentAccount || DBPayment?.paymentAccount

        DBPayment.generalPatientInfo =
        {
            patientName: patientName || DBPayment?.generalPatientInfo?.patientName,
            cellNo: cellNo?.replace("-", "") || DBPayment?.generalPatientInfo?.cellNo,
            email: email || DBPayment?.generalPatientInfo?.email
        }



        console.log("DBPayment before saving", DBPayment);
        


        await DBPayment.save({ validateBeforeSave: false })
    }





    appointment.generalPatientInfo.patientName = patientName || appointment.generalPatientInfo.patientName,
    appointment.generalPatientInfo.cellNo = cellNo?.replace("-", "") || appointment.generalPatientInfo.cellNo,
    appointment.generalPatientInfo.email = email || appointment.generalPatientInfo.email,
    appointment.forSession = forSession || appointment.forSession,
    appointment.diagnoses = diagnoses || appointment.diagnoses
    appointment.paymentStatus = paymentStatus || appointment.paymentStatus
    appointment.status = treatmentStatus || appointment.status
    appointment.comment = appointmentComment || appointment.comment
    appointment.sessionNumber = sessionNumber || appointment.sessionNumber
    



    await appointment.save({ validateBeforSave: false })



    return res
        .status(200)
        .json(
            new APIResponse(200, "Appointment details updated successfully.", appointment)
        )




})

export { updatingAppointmentDetails }