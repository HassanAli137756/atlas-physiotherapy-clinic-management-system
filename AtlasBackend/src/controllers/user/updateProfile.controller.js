import mongoose from 'mongoose'
import { Appointment } from '../../models/Appointment.model.js'
import { Profile } from '../../models/Profile.model.js'
import { User } from '../../models/User.model.js'
import { APIError } from '../../utils/apiError.js'
import { APIResponse } from '../../utils/apiResponse.js'
import { asyncHandler } from '../../utils/asyncHander.js'
import { Package } from '../../models/Package.model.js'
import { Payment } from '../../models/Payment.model.js'



const updateProfile = asyncHandler(async (req, res) => {

    const profileId = req.body?.profileId
    const patientName = req.body?.patientName
    const cellNo = req.body?.cellNo

    console.log("body: ", req.body)

    if (!profileId) {
        throw new APIError(400, "Please provide profile id")
    }

    if (cellNo?.replace("-", "")?.trim()?.length !== 11) {
        throw new APIError(400, "Please a valid 11 digit Pakistani cell number.")
    }

    if (!patientName?.trim() || !cellNo?.trim()) {
        throw new APIError(400, "Please provide all required fields")
    }



    const DBProfile = await Profile.findById(profileId)

    if (!DBProfile?._id) {
        throw new APIError(404, "Profile with given id does'nt exist in data base")
    }

    const alreadyExistedProfiles = await Profile.find(
    {
        cellNo: cellNo?.trim()?.replace("-", "")
    }
    )


    if (alreadyExistedProfiles?.length > 1 || (alreadyExistedProfiles?.length > 0 && !alreadyExistedProfiles?.[0]?._id.equals(profileId))) {
        throw new APIError(404, "Profile with this number already existed.")
    }


    await User.findOneAndUpdate(
    {
        _id: DBProfile?.patientAccount
    },
    {
        $set:
        {
            "fullName": patientName,
            "cellNo": cellNo?.replace("-", "")
        }
    }
    )

    

    
    await Appointment.updateMany(
        {
            userProfileId: new mongoose.Types.ObjectId(profileId)
        },
        {
            $set:
            {
                "generalPatientInfo.patientName": patientName,
                "generalPatientInfo.cellNo": cellNo?.replace("-", "")
            }
        }
    )

    
    await Package.updateMany(
        {
            userProfile: new mongoose.Types.ObjectId(profileId)
        },
        {
            $set:
            {
                "generalPatientInfo.patientName": patientName,
                "generalPatientInfo.cellNo": cellNo?.replace("-", "")
            }
        }
    )

    await Payment.updateMany(
        {
            userProfile: new mongoose.Types.ObjectId(profileId)
        },
        {
            $set:
            {
                "generalPatientInfo.patientName": patientName,
                "generalPatientInfo.cellNo": cellNo?.replace("-", "")
            }
        }
    )

    DBProfile.name = patientName?.trim()
    DBProfile.cellNo = cellNo?.trim()?.replace("-", "")
    
    await DBProfile.save({validateBeforeSave: false})


    return res
        .status(200)
        .json(
            new APIResponse(200, "Successfully updated profile", DBProfile)
        )



})

export { updateProfile }