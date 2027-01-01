
import mongoose, {Schema} from 'mongoose'

const appointmentSchema = new Schema(
{
    createdBy:
    {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    statusUpdatedBy:
    {
        type: Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    userProfileId:
    {
        type: Schema.Types.ObjectId,
        ref: "Profile",
        required: true
    },
    generalPatientInfo:
    {
        type:
        {
            patientName:
            {
                type: String,
                required: true
            },
            email:
            {
                type: String
            },
            cellNo:
            {
                type: String
            }
        }
    },
    packageId:
    {
        type: Schema.Types.ObjectId,
        ref: "Package",
    },
    doctor:
    {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    times:
    {
        time: String,
        date: Date,
        cancellingTime: Number,
        remainingTime: Number,
        timeOfUpdation: Number

    },
    forSession:
    {
        type: String,
        enum: ["cupping", "physiotherapy", "dryNeedling", "checkUp"],
        trim: true,
        default: "checkup",
        required: true
    },
    diagnoses:
    {
        type: String
    },
    cups:
    {
        type: String
    },
    status:
    {
        type: String,
        enum: ["pending", "done", "cancelled"],
        default: "pending"
    },
    isPackageSession:
    {
        type: Boolean,
        default: false,
        required: true
    },
    totalSessions:
    {
        type: Number
    },
    sessionNumber:
    {
        type: Number
    },
    paymentId:
    {
        type: Schema.Types.ObjectId,
        ref: "Payment",
    },
    comment:
    {
        type: String
    }
    

},
{
    timestamps: true
}
)


export const Appointment = mongoose.model("Appointment", appointmentSchema)


