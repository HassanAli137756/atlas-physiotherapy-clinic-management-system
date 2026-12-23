
import mongoose, {Schema} from 'mongoose'

const expenseSchema = new Schema(
{
    ammount:
    {
        type: Number,
        required: true,
    },
    spendingDate:
    {
        type: Date,
        required: true,
    },
    expenseType:
    {
        type: String,
        enum: ["clinical", "nonClinical"],
        required: true,
    },
    title:
    {
        type: String,
        required: true,
    },
    description:
    {
        type: String,
    },
},
{
    timestamps: true
}
)


export const Expense = mongoose.model("Expense", expenseSchema)