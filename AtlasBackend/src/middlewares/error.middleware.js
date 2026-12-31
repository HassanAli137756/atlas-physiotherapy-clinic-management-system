import jwt from "jsonwebtoken"
import {APIResponse} from '../utils/apiResponse.js'

const errorMiddleware = (error, req, res, next) =>
{
    console.log("Error middleware executed", error?.message);
    
    if(error instanceof jwt.TokenExpiredError)
    {
        return res
        .status(401)
        .json(
            new APIResponse(401, "jwt have expired")
        )
    }

    else
    {
        return res
        .status(error?.statusCode || 500)
        .json(
            new APIResponse(error?.statusCode || 500, error?.message || "Something went wrong", [error?.message])
        )
    }
}

export {errorMiddleware}