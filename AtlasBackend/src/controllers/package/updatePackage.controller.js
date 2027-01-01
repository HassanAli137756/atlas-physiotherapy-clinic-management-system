import { Package } from '../../models/Package.model.js'
import { Appointment } from '../../models/Appointment.model.js'
import { Payment } from '../../models/Payment.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const updatePackageDetails = asyncHandler(async (req, res) => {
    
    

    const packageId = req.body?.packageId
    
    const doctor = req.body?.doctor
    const endingDate = req.body?.endingDate || null
    const payable = req.body?.payable
    const paymentStatus = req.body?.paymentStatus
    const packageStatus = req.body?.packageStatus
    const totalSessions = req.body?.totalSessions
    const doneSessions = req.body?.doneSessions
    const startingDate = req.body?.startingDate
    const packageComment = req?.body?.packageComment
    const forSession = req.body?.forSession


    if(!packageId)
    {
        throw new APIError(404, "Package id isn't provided")
    }


    

    const DBPackage = await Package.
    findOne({_id: packageId})
    .populate("appointments")
    .populate("payments")


    if (!DBPackage?._id) {
        throw new APIError(404, "Failed to find package from data base.")
    }


    if(doctor?.length > 0)
    {
        if(!DBPackage.doctor.equals(doctor))
        {
            const DBAppointments = DBPackage.appointments || []
            const DBPayments = DBPackage.payments || []

            if(DBAppointments.length > 0)
            {
                await Promise.all(
                DBAppointments.map(async appointment =>
                {
                    if(!appointment.doctor.equals(doctor))
                    {
                        await Appointment.findOneAndUpdate(
                        {"_id": appointment._id},
                        {$set: {doctor: doctor}}
                        )
                    }
                }
                ))
            }

            if(DBPayments.length > 0)
            {
                await Promise.all(
                DBPayments.map( async payment =>
                {
                    if(!payment.doctor.equals(doctor))
                    {
                        await Payment.findOneAndUpdate(
                        {"_id": payment._id},
                        {$set: {doctor: doctor}}
                        )
                    }
                }
                )
            )
            }
        }
    }


    if(totalSessions)
    {
        if(totalSessions !== DBPackage.totalSessions)
        {
            const DBAppointments = DBPackage.appointments || []

            
            if (DBAppointments.length > 0) {
                await Promise.all(
                    DBAppointments.map(async appointment => {
                        if (appointment.totalSessions !== totalSessions) 
                        {
                            await Appointment.findOneAndUpdate(
                                { "_id": appointment._id },
                                { $set: { totalSessions: totalSessions } }
                            )
                        }
                    }
                    ))
            }
        }
    }

    
    DBPackage.endingDate = endingDate || DBPackage.endingDate
    DBPackage.payable = payable || DBPackage.payable
    DBPackage.paymentStatus = paymentStatus || DBPackage.paymentStatus
    DBPackage.packageStatus = packageStatus || DBPackage.packageStatus
    DBPackage.endingDate = endingDate || DBPackage.endingDate
    DBPackage.doneSessions = doneSessions || DBPackage.doneSessions
    DBPackage.startingDate = startingDate || DBPackage.startingDate
    DBPackage.forSession = forSession || DBPackage.forSession
    DBPackage.totalSessions = totalSessions || DBPackage.totalSessions
    DBPackage.doctor = doctor || DBPackage.doctor
    DBPackage.comment = packageComment || DBPackage.comment

    await DBPackage.save({validateBeforeSave: true})

    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully updated package", DBPackage)
        )



})

export { updatePackageDetails }