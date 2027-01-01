import { Package } from '../../models/Package.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'



const addPackage = asyncHandler(async (req, res) => {
    
    
    const 
    {
        patientName,
        cellNo,
        email,
        userProfile,
        doctor,
        payable=5500,
        paymentStatus="pending",
        packageStatus="pending",
        totalSessions=6,
        doneSessions=0,
        startingDate=new Date(),
        forSession="physiotherapy",
    }
    = req.body

    const endingDate = req.body?.endingDate || null
    const packageComment = req.body?.packageComment

    if(
        [userProfile, doctor, paymentStatus, packageStatus, packageStatus,  doneSessions, forSession, patientName]
        .some(field => !field || field?.trim() == "")
    )
    {
        throw new APIError(400, "Please provide all required fields")
        

    }


    const DBPendingPackage = await Package.
    findOne(
    {
        userProfile: userProfile, 
        packageStatus: "pending", 
        forSession: forSession
    })

    if (DBPendingPackage?._id) {
        throw new APIError(404, "This user already has an pending package with the same session type.")
    }

    const newPackage = await Package.create(
    {
        generalPatientInfo:
        {
            cellNo,
            email,
            patientName
        },
        userProfile,
        doctor,
        payable,
        paymentStatus,
        packageStatus,
        totalSessions,
        doneSessions,
        startingDate,
        forSession,
        appointments:[],
        endingDate,
        payments:[],
        comment: packageComment
    }
    )


    
    if (!newPackage?._id) {
        throw new APIError(400, "Oops failed to create package, please try again")
    }

    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully created package", newPackage)
        )



})

export { addPackage }