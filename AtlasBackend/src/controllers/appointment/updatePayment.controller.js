import { Package } from "../../models/Package.model.js";
import { Payment } from "../../models/Payment.model.js";
import {APIError} from '../../utils/apiError.js'
import {APIResponse} from '../../utils/apiResponse.js'
import {asyncHandler} from '../../utils/asyncHander.js'



const updatingPayment = asyncHandler( async (req, res) =>
{
    const
    {
        patientName,
        cellNo,
        email,
        payable,
        paid,
        paymentDate,
        demandingDate,
        paymentWay,
        paymentId,
        paymentComment,
        paymentAccount,
    } = req?.body

    const requester = req.user





    if(!paymentId)
    {
        throw new APIError(400, "Appointment refrence is not provided")
    }
    
    if(paymentWay?.trim() == "online" && !paymentAccount)
    {
        throw new APIError(400, "Payment Account is not provided")
    }
    

    if(!requester._id || requester?.role == "patient")
    {
        throw new APIError(401, "User is not authorized to perform this action")
    }


    

    
    const DBPayment = await Payment.findById(paymentId)


    
    
    if(!DBPayment._id)
    {
        throw new APIError(404, "Payment does'nt exist in data base")
    }

    const paymentPaid = Number(paid) === 0 ? Number(paid) : (Number(paid) || DBPayment?.paid)
    const paymentPayable = Number(payable) === 0 ? Number(payable) : (Number(payable) || DBPayment?.payable)

    
    
    if(paymentPaid > paymentPayable)
    {
        throw new APIError(400, "Paid ammount can't be greater than payable ammount.")
    }




        
        
    if(DBPayment?.packageId)
    {

        const DBPackage = await Package
            .findById(DBPayment?.packageId)
            .populate("payments", "paid")



        if (!DBPackage._id) {
            throw new APIError(404, "Failed to find package from data base.")
        }


        if (Number(paid) > 0) {

            let totalPaid = Number(paid)

            DBPackage.payments.map(pay => !pay?._id?.equals(paymentId)  ? (console.log("pay?._id", pay?._id), totalPaid += Number(pay.paid)) : null)

            console.log("totalPaid", totalPaid);


            if (totalPaid > Number(DBPackage.payable)) {
                throw new APIError(400, "Package's paid becomes greater than package's payable ammount with addition of this payment, please provide paid ammount according to payable payment.")

            }


            
                    
         
            }
        
    }
    


    
    DBPayment.payable = paymentPayable
    DBPayment.paid = paymentPaid
    DBPayment.paymentStatus = paymentPaid >= paymentPayable ? "paid" : "pending"
    DBPayment.paymentDate = paymentDate ? new Date(paymentDate) : DBPayment.paymentDate
    DBPayment.demandingDate = demandingDate ? new Date(demandingDate) : DBPayment.demandingDate
    DBPayment.paymentWay = paymentWay || DBPayment.paymentWay
    DBPayment.comment = paymentComment || DBPayment.comment
    DBPayment.paymentAccount = paymentWay == "online" ? paymentAccount || DBPayment.paymentAccount : ""
    DBPayment.generalPatientInfo = 
    {
        patientName: patientName || DBPayment?.generalPatientInfo?.patientName,
        cellNo: cellNo?.replace("-", "") || DBPayment?.generalPatientInfo?.cellNo,
        email: email || DBPayment?.generalPatientInfo?.email
    }


    
    
    await DBPayment.save({validateBeforeSave: false})


    return res
    .status(201)
    .json(
        new APIResponse(201, "Successfully updated payment", DBPayment)
    )

    

})

export {updatingPayment}