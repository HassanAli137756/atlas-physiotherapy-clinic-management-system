import React from "react";

import { GeneralSearcher } from "./GeneralComponents/GeneralSearcher";
import { useSelector } from "react-redux";
import { ErrorMessage } from "../utils/ErrorMessage";
import { GeneralPaymentSearcher } from "./GeneralComponents/GeneralPaymentSearcher";
import { CustomButton } from "../utils/CustomButton";



function PaymentSearcher() {

    const
        {
            userData,
            isAuthorized,
            isLoading
        }
            = useSelector(state => state.userReducer.userInfo)
    const role = userData?.role

    console.warn("user in payment searcher: ", userData);
    
    
    if (isAuthorized && !isLoading && userData?._id) {
        return (
            <div>
                <GeneralPaymentSearcher
                    showCellNo={role !== "patient" ? true : false}
                    showProfile={role !== "patient" ? true : false}
                    showEmail={role !== "patient" ? true : false}
                    showPatientName={role !== "patient" ? true : false}
                    showSelectDoctor={role !== "doctor" ? true : false}
                />
            </div>
        )
    }
    else {
        return (
            <ErrorMessage
                message="Please login to access this page"
            />
        )
    }
}


export { PaymentSearcher }