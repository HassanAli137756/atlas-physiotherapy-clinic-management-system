import React, { useEffect, useState } from 'react'
import { GeneralPayments } from '../GeneralComponents/GeneralPayments'
import { useAxios } from '../../useAxios'
import { useSelector } from 'react-redux'
import { ErrorMessage } from '../../utils/ErrorMessage'
import {CustomButton} from '../../utils/CustomButton'
import {Loading} from '../../utils/Loading'
import { GeneralPaymentCards } from '../GeneralComponents/GeneralPaymentCards'
import SessionBasedPaymentDetails from '../GeneralComponents/SessionBasedPaymentDetails'


let startingDefault = new Date()
let endingDefault = new Date()
startingDefault.setDate((startingDefault.getDate() - startingDefault.getDay()) + 1)
endingDefault.setDate(startingDefault.getDate() + 5)

function ReceptionistPayments() {

  const [startingDate, setStartingDate] = useState(startingDefault.toLocaleDateString('en-CA'));
  const [endingDate, setEndingDate] = useState(endingDefault.toLocaleDateString('en-CA'));


  let { data, error, loading, request, setError } = useAxios()
  const RTKUser = useSelector(state => state.userReducer.userInfo)

  const fetchPaymentDetails = async () => {
    if (!RTKUser?.userData?._id) {
      setError("Failed to get your profile, please login to perform this action")
      return;
    }


    await request("/receptionist/get-payment-details", "post", 
    {
      starting: startingDate,
      ending: endingDate
    })



  }

  useEffect(() => {
    if (!RTKUser?.userData?.userProfileId) 
    {
      setError("There is no user provided");
    }
    fetchPaymentDetails()
  }, [RTKUser])

  console.log("starting", startingDate);
  console.log("ending", endingDate);
  
  




  return (
    <div>
      
      {
        loading &&
        (<Loading />)
      }

      {
        error?.length > 0 &&
        <div className='flex justify-center'>
          <div>
            <ErrorMessage message={error} />
            <CustomButton name='Reload' onClick={() => fetchPaymentDetails()} />
          </div>
        </div>
      }

      {
        !loading && data &&
        <div>
        <GeneralPayments
        reload={() => fetchPaymentDetails()}
        endingDate={endingDate}
        startingDate={startingDate}
        setStartingDate={(date) => setStartingDate(date)}
        setEndingDate={(date) => setEndingDate(date)}
        isReceptionist={true}

        
        monthlyPaid={data?.monthlyPaid?.paidAmount || 0}
        
        todaysPaid={data?.todaysPaid?.paidAmount || 0}
        todayPendingPayment={data?.todayPendingPayment?.pendingAmount || 0}

        />

        <br />

        <SessionBasedPaymentDetails
        checkUpTotal={data?.checkUpTotal?.paidAmount || 0}
        cuppingTotal={data?.cuppingTotal?.paidAmount || 0}
        dryNeedlingTotal={data?.dryNeedlingTotal?.paidAmount || 0}
        netTotal={data?.overAllTotal?.paidAmount || 0}
        physioTotal={data?.physioTotal?.paidAmount || 0}
        
        
        />

        <br />

        <GeneralPaymentCards
        payments={data?.paymentDocs}
        />

        </div>
        
      }
      
      
    </div>
  )
}

export {ReceptionistPayments}