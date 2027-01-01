import { Appointment } from "../../models/Appointment.model.js";
import { Package } from "../../models/Package.model.js";
import { Payment } from "../../models/Payment.model.js";
import { Profile } from "../../models/Profile.model.js";
import { User } from "../../models/User.model.js";
import {APIError} from '../../utils/apiError.js'
import {APIResponse} from '../../utils/apiResponse.js'
import {asyncHandler} from '../../utils/asyncHander.js'


const generateTimes = (appointmentRawDate, appointmentRawTime) =>
{
    if(!appointmentRawTime?.trim() || !appointmentRawDate?.trim())
    {
        return {sessionTimeLine: "", cancellTimeLine: "", updationTimeLine: ""}
    }
    
    const currentDate = new Date()
    const appointmentDate = new Date(appointmentRawDate)
    const [hours, minutes] = appointmentRawTime.split(":").map(field => field)

    

    appointmentDate.setHours(hours ? Number(hours) + 12 : 0, Number(minutes) || 0, 0, 0)

    const sessionTimeLine = appointmentDate.getTime()
    const cancellTimeLine = appointmentDate.getTime() - (60 * 60 * 1000)
    const updationTimeLine = Date.now() + (15 * 60 * 1000)

    return {sessionTimeLine, cancellTimeLine, updationTimeLine}
}





const addAppointment = asyncHandler( async (req, res) =>
{
    const 
    {
        patientName,
        email,
        cellNo="",
        doctor,
        time,
        date,
        day,
        forSession,
        diagnoses,
        profileId,
        payable=0,
        paid=0,
        status="pending",
        isForRecord=false,
        paymentWay="cash"
    } = req.body

    const isPackageSession = req?.body?.isPackageSession || true
    const paymentDemandingDate = req?.body?.paymentDemandingDate || new Date()
    const paymentPayingDate = req?.body?.paymentPayingDate
    const paymentAccount = req?.body?.paymentAccount
    const appointmentComment = req?.body?.appointmentComment
    const paymentComment = req?.body?.paymentComment


    console.log("req.body: ", req.body);
    
    

    const creater = req.user
    

    if(!creater?._id)
    {
        throw new APIError(401, "Please login to book an appointment")
    }

    if(paymentWay?.trim() == "online" && !paymentAccount?.trim())
    {
        throw new APIError(401, "Please provide payment account as payment is online")
    }
    
    if(
        [patientName, doctor, time, date, forSession, cellNo, profileId]
        .some(field => !field/*  || field?.trim() == "" */)
    )
    {
        throw new APIError(400, "Please provide all required fields")
        

    }

    if(!isForRecord && !day)
    {
        throw new APIError(400, "Please provide a valid day.")
    }

    if(paid > 0 && !paymentPayingDate)
    {
        throw new APIError(400, "Please provide a valid date at which payment paid.")
    }



    const input = new Date(date).toLocaleDateString("en-CA");
    const startingDate = new Date(input + "T00:00:00.000Z");
    const endingDate = new Date(input + "T23:59:59.999Z");





    const existingBooking = await Appointment.find(
        {
        "times.date":
        {
            $gte: startingDate,
            $lt: endingDate,
        },
        'userProfileId': profileId,
        "forSession": forSession
    }
    )

    if(existingBooking?.length > 0)
    {
        throw new APIError(400, "Already has an appointment with same session on this date.")

    }

    const DBDoctor = await User.findById(doctor).select("_id doctorField")


    if (!DBDoctor?._id) {
        throw new APIError(500, "Failed to fetch doctor from database")
    }


    const bookingDate = new Date(date)

    

    const DBPendingPackage = await Package
    .findOne({userProfile: profileId, packageStatus: "pending"})
    .populate("payments", "paid")

    
    if(isPackageSession && DBPendingPackage?._id && DBPendingPackage?.forSession == forSession)
    {
        const sessionsDifference = DBPendingPackage.totalSessions - DBPendingPackage.doneSessions

        if(sessionsDifference <= 0)
        {
            throw new APIError(400, "Patient has a pending package whose sessions are completed but package is still pending resolve it first to book appointment.")
        }

        
        if(Number(paid) > 0)
        {
            
            let totalPaid = Number(paid)

            DBPendingPackage.payments.map(pay => totalPaid += Number(pay.paid))


            if (totalPaid > Number(DBPendingPackage.payable)) 
            {
                throw new APIError(400, "Package paid becomes greater than payable ammount with addition of this payment, please provide paid ammount according to payable payment.")

            }
            

        }


        
    }



    if (!isForRecord) 
    {


        

        if (!DBDoctor?.doctorField?.onDuty) {
            throw new APIError(400, "Sorry to say your selected doctor is on leave")
        }

        const DBSelectedTime = DBDoctor.doctorField.times[day.toLowerCase()].filter(item => item.time == time)




        if (!DBSelectedTime[0]?.availability || !DBSelectedTime[0]?.status) {
            throw new APIError(400, "Your selected time is not available at that time")
        }


        if (day?.toLowerCase() === "sunday" || bookingDate.toLocaleDateString("en-US", { weekday: "long" }).toLocaleLowerCase() == "sunday") {
            throw new APIError(400, "Sunday is off, please booked appointment on another day")
        }


    }


    if(cellNo?.replace("-", "")?.length <= 12 && cellNo?.replace("-", "")?.length >= 12)
    {
        throw new APIError(400, "Enter a valid 11 digit phone number")

    }

  
    const {cancellTimeLine, sessionTimeLine, updationTimeLine} = generateTimes(date, time)


    if((!cancellTimeLine || !sessionTimeLine ) && !isForRecord)
    {
        throw new APIError(500, "Failed to generate times")
    }



    const newAppointment = await Appointment.create(
    {
        createdBy: creater?._id,
        diagnoses,
        doctor,
        forSession,
        generalPatientInfo: 
        {
            cellNo: cellNo?.replace("-", ""),
            email,
            patientName
        },
        status,
        times:
        {
            cancellingTime: isForRecord ? 0 : cancellTimeLine,
            date: bookingDate,
            remainingTime: isForRecord ? 0 : sessionTimeLine,
            time: time,
            timeOfUpdation: isForRecord ? 0 : updationTimeLine
        },
        userProfileId: profileId,
        comment: appointmentComment
    }
    )


    if(!newAppointment?._id)
    {
        throw new APIError(500, "Failed to book this time, try again")
    }

    if (!isForRecord) {
        DBDoctor.doctorField.times[day?.toLowerCase()] = DBDoctor.doctorField.times[day?.toLowerCase()].map(item => (item.time == time ? { ...item, availability: false } : item))

        await DBDoctor.save({ validateBeforeSave: false })
    }

    if(!DBPendingPackage?._id)
    {
        
    }


    let paymentId = null

    if(paid > 0 || !DBPendingPackage?._id)
    {

        console.log("Yes executing");
        
        
    const paymentDoc = await Payment.create(
    {
        
        generalPatientInfo: 
        {
            cellNo: cellNo?.replace("-", ""),
            email,
            patientName
        },
        userProfile: profileId,
        paymentWay,
        appointmentId: newAppointment._id,
        demandingDate: paymentDemandingDate,
        doctor: doctor,
        forSession: forSession,
        isPackagePayment: isPackageSession && DBPendingPackage?._id ? true : false,
        packageId: DBPendingPackage?._id,
        paid: paid,
        payable: payable,
        paymentDate: paymentPayingDate,
        paymentStatus: Number(paid) > 0 ? "paid" : "pending",
        paymentAccount,
        comment: paymentComment

    }
    )

    if(!paymentDoc?._id)
    {
        await Appointment.deleteOne({_id: newAppointment._id})
        throw new APIError(500, "Failed to book slot, try again")
    }

    paymentId = paymentDoc?._id


    newAppointment.paymentId = paymentDoc?._id

     
    }

    


        
    


    if(isPackageSession && DBPendingPackage?._id && DBPendingPackage?.forSession == forSession && DBPendingPackage?.doctor == doctor)
    {
        newAppointment.packageId = DBPendingPackage?._id

        DBPendingPackage.doneSessions += 1

        if(DBPendingPackage.doneSessions >= DBPendingPackage.totalSessions)
        {
            DBPendingPackage.packageStatus = "completed"
            DBPendingPackage.endingDate = new Date()
        }

        DBPendingPackage.appointments = [...DBPendingPackage.appointments, newAppointment._id]

        if(paymentId && Number(paid) > 0)
        {
            
            let totalPaid = Number(paid)

            DBPendingPackage.payments.map(pay => totalPaid += Number(pay.paid))


            if(totalPaid >= Number(DBPendingPackage.payable))
            {
                DBPendingPackage.paymentStatus = "paid"
            }
            else
            {
                DBPendingPackage.paymentStatus = "partial"
            }


            DBPendingPackage.payments = [...DBPendingPackage.payments, paymentId]

        }

        newAppointment.isPackageSession = true
        newAppointment.totalSessions = DBPendingPackage.totalSessions
        newAppointment.sessionNumber = DBPendingPackage.doneSessions


        await DBPendingPackage.save({validateBeforeSave: false})
        
    }
        

    
    await newAppointment.save({validateBeforeSave: false})



    return res
    .status(201)
    .json(
        new APIResponse(201, "Successfully booked an appointment", {newAppointment, DBPendingPackage})
    )



})



export {addAppointment, generateTimes}

