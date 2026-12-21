import React from "react";

import { GeneralSearcher } from "./GeneralComponents/GeneralSearcher";
import { useSelector } from "react-redux";
import { ErrorMessage } from "../utils/ErrorMessage";
import { GeneralPaymentSearcher } from "./GeneralComponents/GeneralPaymentSearcher";



function PaymentSearcher() {

    const 
    {
        userData,
        isAuthorized,
        isLoading
    }
    = useSelector(state => state.userReducer.userInfo)
    const role = userData?.role


    if(isAuthorized && !isLoading && userData?._id)
    {
        return (
        <GeneralPaymentSearcher
        showCellNo={role !== "patient" ? true : false}
        showProfile={role !== "patient" ? true : false}
        showEmail={role !== "patient" ? true : false}
        showPatientName={role !== "patient" ? true : false}
        showSelectDoctor={role !== "doctor" ? true : false}
        />
    )
    }
    else
    {
        return (
        <ErrorMessage
        message="Please login to access this page"
        />
    )
    }
}


export { PaymentSearcher }