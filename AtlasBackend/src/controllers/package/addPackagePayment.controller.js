import { Package } from '../../models/Package.model.js'
import { Payment } from '../../models/Payment.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const addPackagePayment = asyncHandler(async (req, res) => {


    const
        {
            userProfileId,
            doctor,
            forSession,
            packageId,
            payable,
            paid,
            paymentDate = new Date(),
            demandingDate = new Date(),
            paymentStatus,
            paymentAccount,
            paymentWay

        }
            = req.body

    const generalPatientInfo = req?.body?.generalPatientInfo || null
    const paymentComment = req?.body?.paymentComment


    if (paymentWay?.trim() == "online" && !paymentAccount) {
        throw new APIError(400, "Payment Account is not provided")
    }


    if (Number(paid) <= 0 || Number(payable) <= 0) {
        throw new APIError(400, "Please provide payable and paid ammount")


    }

    console.log("body: ", req?.body);
    

    if (Number(paid) > Number(payable)) {
        throw new APIError(400, "Paid ammount can't be greater than payable ammount")
    }

    if (
        [   
            userProfileId,
            doctor,
            forSession,
            packageId,
            paymentDate,
            demandingDate,
            paymentStatus
        ]
            .some(field => !field || field?.trim() == "")
    ) {
        throw new APIError(400, "Please provide all required fields")
    }
    if(!generalPatientInfo) 
        {
        throw new APIError(400, "Please provide all required fields")
    }


    const DBPackage = await Package
        .findById(packageId)
        .populate("payments", "paid")

    if (!DBPackage?._id) {
        throw new APIError(404, "There is no package exist in data base.")
    }


     if (Number(paid) > 0) {

            let totalPaid = Number(paid)

            DBPackage.payments.map(pay => totalPaid += Number(pay.paid))



            if (totalPaid > Number(DBPackage.payable)) {
                throw new APIError(400, "Package's paid becomes greater than package's payable ammount with addition of this payment, please provide paid ammount according to payable payment.")

            }

        }

    const newPayment = await Payment.create(
        {
            generalPatientInfo,
            demandingDate,
            doctor,
            forSession,
            isPackagePayment: true,
            packageId,
            paid,
            payable,
            paymentDate,
            paymentStatus: "paid",
            userProfile: userProfileId,
            paymentWay,
            comment: paymentComment,
            paymentAccount: paymentWay == "online" ? paymentAccount : ""

        }
    )



    if (!newPayment?._id) {
        throw new APIError(400, "Oops failed to create payment document.")
    }




    let totalPaid = Number(paid)

    DBPackage.payments.map(pay => !pay?._id?.equals(newPayment._id)  ? totalPaid += Number(pay.paid) : null)


    if (totalPaid >= Number(DBPackage.payable)) {
        DBPackage.paymentStatus = "paid"
    }
    else {
        DBPackage.paymentStatus = "partial"
    }


    DBPackage.payments.push(newPayment._id)

    await DBPackage.save({ validateBeforeSave: false })


    return res
        .status(200)
        .json(
            new APIResponse(200, "Payment added successfully in package.", newPayment)
        )



})

export { addPackagePayment }