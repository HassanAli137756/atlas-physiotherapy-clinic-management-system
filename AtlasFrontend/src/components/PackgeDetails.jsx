
import {
  UserRound,
  CalendarDays,
  Clock,
  CheckCircle2,
  Stethoscope,
  Activity,
  CalendarCheck,
  Clock3,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { PackageOverview } from "./GeneralComponents/PackageOverview";
import { PackagePaymentHistory } from "./GeneralComponents/PaymentCards";
import { useLocation } from "react-router-dom";
import { CustomButton } from "../utils/CustomButton";
import { ErrorMessage } from "../utils/ErrorMessage";
import { Loading } from "../utils/Loading";
import { useAxios } from "../useAxios";
import { AppointmentCards } from "./GeneralComponents/AppointmetCards";

const PackageDetails = () => {
  // Dummy Package Data
  
  

  const [detailItems, setDetailsItems] = useState([])
  const [totalPaid, setTotalPaid] = useState(0)

  

  let { data, error, loading, request, setError } = useAxios()
  const {state} = useLocation()



  const fetchPackageDetails = async () => {
    
    if(!state?.packageId)
    {
      setError("Please provide package refrence")
      return
    }


    await request(`/package/get-package-details/${state?.packageId}`)

  }

  useEffect(() => {

    fetchPackageDetails()


  }, [])


  useEffect(() => {

    if(!loading && data?._id)
    {
      data?.payments?.map(pay => setTotalPaid(prev => (prev += pay?.paid)))

      setDetailsItems(
        [
          {
            label: "Total Sessions",
            value: data?.totalSessions,
            icon: Activity,
          },
          {
            label: "Completed Sessions",
            value: data?.doneSessions,
            icon: CheckCircle2,
          },
          {
            label: "Remaining Sessions",
            value: data?.totalSessions - data?.doneSessions,
            icon: Clock,
          },
          {
            label: "For Session",
            value: data?.forSession,
            icon: Stethoscope,
          },
          {
            label: "Payment Status",
            value: data?.paymentStatus,
            icon: data?.paymentStatus == "paid" ? CheckCircle2 : Clock3,
          },
          {
            label: "Package Status",
            value: data?.packageStatus,
            icon: data?.packageStatus == "completed" ? CheckCircle2 : Clock3,
          },
          {
            label: "Assigned Doctor",
            value: data?.doctor?.fullName,
            icon: UserRound,
          },
          {
            label: "Starting Date",
            value: new Date(data?.startingDate).toLocaleDateString("en-US", {dateStyle: "medium"}),
            icon: CalendarDays,
          },
          {
            label: "Ending Date",
            value: new Date(data?.endingDate).toLocaleDateString("en-US", {dateStyle: "medium"}),
            icon: CalendarCheck,
          },
        ]
      )
    }

  }, [data])





return (
  <div className="w-full space-y-6">

    
          {
            loading &&
            (<Loading />)
          }
    
          {
            error?.length > 0 &&
            <div className='flex justify-center'>
              <div>
                <ErrorMessage message={error} />
                <CustomButton 
                name='Fetch Again' 
                onClick={() => fetchPackageDetails()} />
              </div>
            </div>
          }
    

    {/* Page Heading */}
    <div>
      <h1 className="text-xl font-semibold text-gray-800">
        Package Details
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        View package information, payment details and session history.
      </p>
    </div>

    
    {
      !loading && data &&
      <div>
        {/* Package Overview */}
    <PackageOverview
      packageDetails={data}
      totalPaid={totalPaid}
      totalPayable={data?.payable}
      paymentStatus={data?.paymentStatus}
      packageStatus={data?.packageStatus}
      detailItems={detailItems}
      packageName={data?.forSession}
    />

    <br />

          <div className="relative">
            <PackagePaymentHistory
            packageId={data?._id}
            reFetcher={request}
            packageDetails={
            {
              userProfileId: data?.userProfile?._id,
              doctor: data?.doctor?._id,
              forSession: data?.forSession,
              packageId: data?._id,
              generalPatientInfo: data?.generalPatientInfo
            }}
              payments={data?.payments}
            />
          </div>
      </div>
    }

    {/* Session History */}

    <AppointmentCards
    showPackageDetailsbutton={false}
    isPackageSessions={true}
    givenDoctor={data?.doctor}
    appointments={data?.appointments}
    header="All Package Sessions"
    isDateShow={true}
    isBookingButtonShow={true}
    isReceptionist={true}
    message="All appointments for this package."
    />

  </div>
);

};

export {PackageDetails};
