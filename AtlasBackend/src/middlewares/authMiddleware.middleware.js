import jwt from "jsonwebtoken"
import {APIError} from '../utils/apiError.js'


const authMiddleware = (req, res, next) =>
{
    
        const incommingAccessToken = req.cookies?.accessToken

        if(!incommingAccessToken)
        {
        throw new APIError(400, "Access token is not found")
        }


        const decodedToken = jwt.verify(incommingAccessToken, process.env.ACCESS_TOKEN_SECRET)


        req.user = decodedToken

        next()


}


export {authMiddleware}