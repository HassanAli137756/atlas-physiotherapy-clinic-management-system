import mongoose from 'mongoose'
import {DB_NAME} from '../constansts.js'
import {app} from '../app.js'


const connectDB = async () =>
{
    
    try
    {
        console.log("DB URI: ", process.env.DB_URI);
        const connectionInstance = await mongoose.connect(`${process.env.DB_URI}/${DB_NAME}`)


        app.get("/DBhost", (req, res) =>
        {
            res.send(`DB connected at port: ${connectionInstance.connection.host}`)
        })
        

        console.log('Successfully connected with DB at host:', connectionInstance.connection.host);



        return connectionInstance
    }
    catch(err)
    {
        console.log("No connection", err);
        
    }
}



export {connectDB}