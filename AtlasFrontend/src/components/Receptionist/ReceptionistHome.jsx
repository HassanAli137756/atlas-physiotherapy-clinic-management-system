import React, { useEffect, useState } from 'react'
import { GeneralHome } from '../GeneralComponents/GeneralHome'
import { useAxios } from '../../useAxios'
import { useSelector } from 'react-redux'
import {Loading} from '../../utils/Loading'
import { ErrorMessage } from '../../utils/ErrorMessage'
import {CustomButton} from '../../utils/CustomButton'

function ReceptionistHome() {


  let { data, error, loading, request, setError } = useAxios()
  const RTKUser = useSelector(state => state.userReducer.userInfo)



  const fetchHomeDetails = async () => {
    if (!RTKUser?.userData?._id) {
      setError("Failed to get your profile, please login to perform this action")
      return;
    }


    await request("/receptionist/get-home-details")



  }

  console.log("dataaaaa: ", data)

  useEffect(() => {
    if (!RTKUser?.userData?.userProfileId) 
    {
      setError("There is no user provided");
    }
    fetchHomeDetails()
  }, [RTKUser])

  

  return (
    <div>
        <div className='grid gap-5 sm:grid-cols-2'>
          <CustomButton
          name='Create Profile'
          path='/create-profile'
          />
          <CustomButton
          name='Profile Searcher'
          path='/profile-searcher'
          />
        </div>
  
      <div className='relative min-h-[calc(100vh-4rem)]'>

      {
        loading &&
        (<Loading
        classes='absolute inset-0 z-50'  
        />)
      }

      {
        error?.length > 0 &&
        <div className='flex justify-center'>
          <div>
            <ErrorMessage message={error} />
            <CustomButton name='Reload' onClick={() => fetchHomeDetails()} />
          </div>
        </div>
      }

      {
        !loading && data &&
        <GeneralHome
        doctors={data?.doctors}
        isReceptionist={true}
        userName={RTKUser?.userData?.fullName}
        pendingAppointmentCounts={data?.homeDetails?.pendingAppointmentCounts}
        doneAppointments={data?.homeDetails?.doneAppointmentsCounts}
        paidPayment={data?.paymentData?.paidPayments?.paidAmount}
        pendingPayment={data?.paymentData?.pendingPayments?.pendingAmount}
        todayAppointments={data?.homeDetails?.allAppointments}
        totalAppointments={data?.homeDetails?.totalAppointmentCounts}
        />
      }
      
    </div>
    </div>
  )
}

export {ReceptionistHome}