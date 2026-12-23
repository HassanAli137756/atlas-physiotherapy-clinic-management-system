import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { userRouter } from './routes/user.routes.js'
import {errorMiddleware} from './middlewares/error.middleware.js'
import { appointmentRouter } from './routes/appointment.routes.js'
import { doctorRouter } from './routes/doctor.routes.js'
import { adminRouter } from './routes/admin.routes.js'
import { receptionistRouter } from './routes/receptionist.routes.js'
import { packageRouter } from './routes/package.routes.js'
import mongoose from 'mongoose'
import { expenseRouter } from './routes/expense.routes.js'

const app = express()

app.use(cors(
{
    origin: process.env.ORIGION_URL,
    credentials: true
}
))


app.use(express.urlencoded())
app.use(express.json())
//app.use(express.static())
app.use(cookieParser())






app.get('/', (req, res) =>
{
    res.send(`Hello Hassan Ali !! DB is connected at host: ${mongoose.connection.host}`)
    
})


app.use("/physiotherapy/v1/users", userRouter)

app.use("/physiotherapy/v1/appointments", appointmentRouter)

app.use("/physiotherapy/v1/doctors", doctorRouter)

app.use("/physiotherapy/v1/admin", adminRouter)

app.use("/physiotherapy/v1/receptionist", receptionistRouter)

app.use("/physiotherapy/v1/package", packageRouter)

app.use("/physiotherapy/v1/expense", expenseRouter)

app.use(errorMiddleware)



export { app };
export default app;