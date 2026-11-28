import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

import {Loading} from '../utils/Loading'
import { ErrorMessage } from '../utils/ErrorMessage'


function NonPatientLayout() {


    
    const userInfo = useSelector(
        state => state.userReducer.userInfo
    )


    console.log("We are in Doctor Layout");
    

    
    
    
    

    if (userInfo.isLoadingUser) {

        return (
            <div>
                <Loading />
            </div>
        )

    }
    else if (!userInfo.isAuthorized) {

        return <Navigate to={'/login'} replace />

    }
    else if (userInfo.userData?._id && userInfo.userData?.role !== "patient") {

        return <Outlet />

    }


    return <ErrorMessage message='You are not allowed to access this page' />

}


export { NonPatientLayout }