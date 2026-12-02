import 'dotenv/config.js'

import { app } from "./app.js";
import { connectDB } from "./db/connnectDB.js";

connectDB()
.then((res) =>
{
    app.listen(process.env.LOCALHOST_PORT || 4000, () =>
    {
        console.log("Server listing at port ", process.env.LOCALHOST_PORT);
        
    }
    )
})
.catch((err) =>
{
    console.log("failed to connect DB", err);
    
})