
import mongoose, {Schema} from 'mongoose'

const paymentSchema = new Schema(
{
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
    userProfile:
    {
        type: mongoose.Types.ObjectId,
        ref: "Profile",
        required: true
    },
    appointmentId:
    {
        type: mongoose.Types.ObjectId,
        ref: "Appointment",
    },
    packageId:
    {
        type: mongoose.Types.ObjectId,
        ref: "Package",
    },
    isPackagePayment:
    {
        type: Boolean,
        default: false,
        required: true
    },
    forSession:
    {
        type: String,
        enum: ["cupping", "physiotherapy", "dryNeedling", "checkUp"],
        required: true,
    },
    doctor:
    {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    paymentStatus:
    {
        type: String,
        enum: ["pending", "paid"],
        default: "pending",
        required: true
    },
    payable:
    {
        type: Number,
        default: 1000,
    },
    paid:
    {
        type: Number,
        default: 0,
    },
    paymentDate:
    {
        type: Date,
    },
    demandingDate:
    {
        type: Date,
        default: new Date(),
        required: true,
    },
    paymentWay:
    {
        type: String,
        enum: ["cash", "online"],
        default: "cash",
        required: true
    },
    paymentAccount:
    {
        type: String,
        enum: ["jazzCash", "easyPaisa", "meezan", "bankAlHabib"],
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


export const Payment = mongoose.model("Payment", paymentSchema)