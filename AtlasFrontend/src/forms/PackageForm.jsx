import React, { useEffect, useState } from 'react'
import { TextInput } from '../utils/TextInput'
import { CustomButton } from '../utils/CustomButton'
import { useForm } from 'react-hook-form'
import { useAxios } from '../useAxios'
import { Loading } from '../utils/Loading'
import { ErrorMessage } from '../utils/ErrorMessage'
import { DateInput } from '../utils/DateInput'
import { useDispatch, useSelector } from 'react-redux'
import { SelectInput } from '../utils/CustomSelectInput'
import { ScreenBlankError } from '../utils/ScreenBlankError'
import { CalendarDays, Clock3, CreditCard } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
const sessionTypes =
    [
        {
            label: "Check up",
            value: "checkUp"
        },
        {
            label: "Physiotherapy",
            value: "physiotherapy"
        },
        {
            label: "Cupping",
            value: "cupping"
        },
        {
            label: "Dry Needling",
            value: "dryNeedling"
        },
    ]

const statusOptions =
    [
        {
            label: "Pending",
            value: "pending"
        },
        {
            label: "Completed",
            value: "completed"
        }
    ]
    
const paymentStatusOptions =
    [
        {
            label: "Pending",
            value: "pending"
        },
        {
            label: "Partial",
            value: "partial"
        },
        {
            label: "Paid",
            value: "paid"
        }
    ]


function PackageForm(
    {
        isForUpdation=false,
        providedDoctor,
        doctorsList = [],
        state
    }
) {


    
    console.warn("state in form", state);


    const { handleSubmit, formState: { errors }, register } = useForm()
    const [selectedDoctor, setSelectedDoctor] = useState()
    const [msg, setMsg] = useState("")
    const [doctor, setDoctors] = useState([])
    const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"))
    let { data, error, loading, request, setError } = useAxios()
    const navigate = useNavigate()




    const removeMsg = (time=500 , isNavigate=false) => {
        setTimeout(() => {
        setMsg("")
        if(isNavigate)
        {
            navigate("/book-appointment", {state: {...state, doctorId: selectedDoctor}})
        }
        }, time);
    }

    const handlePackageSubmission = async (formData) => {
        
        const profileId = state?.profileId
        const packageId = state?._id



        console.log("formData: ", formData)



        if (!profileId && !isForUpdation) {
            setError("Please provide user profile id")
            return;Payment 
        }

        

        if (isForUpdation && !packageId) {
            setError("Please provide package id")
            return; 
        }


        formData =
        {
            ...formData,
            patientName: state?.fullName,
            email: state?.email,
            cellNo: state?.cellNo,
            userProfile: profileId,
            packageId,
        }



        if(isForUpdation)
        {
            await request("/package/update-package", "patch", formData)
        }
        else
        {
            
            await request("/package/add-package", "post", formData)

        }


    }



    useEffect(() => {
        if (!(doctor.length > 0)) {
            const readyDoctors = doctorsList.map(doc => ({ value: doc?._id, label: doc?.fullName }))
            setDoctors(readyDoctors)
        }



    }, [doctorsList, selectedDoctor])


    useEffect(() => {

        if (!loading && data) {
            setMsg(isForUpdation ? "Successfully updated package" : "Package booked successfully")
            removeMsg(isForUpdation ? 500  : 1500, isForUpdation ? false : true)

            


        }


    }, [data])








    return (
        <div className='relative'>
            {
                msg.length > 0 &&
                <ScreenBlankError
                    msg={msg}
                />
            }
            <form
                className='relative'
                onSubmit={handleSubmit(handlePackageSubmission)}>
                {
                    loading &&
                    (<Loading />)
                }

                <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                            <CalendarDays size={21} />
                        </div>

                        <div>
                            <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                                Package Details
                            </h2>
                            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                                Patient and package information
                            </p>
                        </div>
                    </div>

                    {
                        !isForUpdation &&
                        <div>
                            <TextInput
                                isDisabled={true}
                                defaultValue={state?.fullName || "No email provided by patient."}
                                isRequired={false}
                                name={"patientName"}
                                lable='Patient Name'
                            />

                            <br />

                            <TextInput
                                isDisabled={true}
                                name={"email"}
                                defaultValue={state?.email || "No email provided by patient."}
                                isRequired={false}
                                lable='Email'
                            />
                            <br />

                            <TextInput
                                isDisabled={true}
                                name={"cellNo"}
                                defaultValue={state?.cellNo || "No cellNo provided by patient."}
                                isRequired={false}
                                lable='Phone Number'
                            />


                            <br />


                            <TextInput
                                isDisabled={true}
                                defaultValue={state?.diagnoses || "No data provided by patient"}
                                isRequired={false}
                                lable='Diagnoses'
                            />

                            <br />

                        </div>
                    }

                    <SelectInput
                        defaultValue={state?.forSession || "physiotherapy"}
                        options={sessionTypes}
                        error={errors}
                        label={"Select Session Type"}
                        name={"forSession"}
                        register={register}
                        placeholder='Select a session type for treatement'
                    />

                    <br />



                    <SelectInput
                        defaultValue={isForUpdation ? state?.packageStatus : "pending"}
                        options={statusOptions}
                        error={errors}
                        label={"Package Status"}
                        name={"packageStatus"}
                        register={register}
                        placeholder='Select an package status'
                    />

                    <br />

                    {
                        doctor?.length > 0 &&
                        <SelectInput
                            onChange={(d) => setSelectedDoctor(d)}
                            defaultValue={providedDoctor}
                            options={doctor}
                            error={errors}
                            label={"Select Doctor"}
                            name={"doctor"}
                            register={register}
                            placeholder='Select a doctor for your treatment'
                        />
                    }

                    <br />

                    <TextInput
                        type='Number'
                        defaultValue={isForUpdation ? state?.totalSessions : 6}
                        errors={errors}
                        name={"totalSessions"}
                        register={register}
                        lable='Total Sessions'
                        placeholder="Enter total sessions for package"
                    />
                    <br />

                    <TextInput
                        type='Number'
                        defaultValue={isForUpdation ? state?.doneSessions : 0}
                        errors={errors}
                        name={"doneSessions"}
                        register={register}
                        lable='Done Sessions'
                        placeholder="Enter completed sessions"
                    />

                </section>

                <br />

                        <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                                    <CreditCard size={21} />
                                </div>

                                <div>
                                    <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                                        Payment Details
                                    </h2>
                                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                                        Package charges and payment information
                                    </p>
                                </div>
                            </div>
                            <div>
                                <TextInput
                                    type='Number'
                                    defaultValue={isForUpdation ? state?.payable : 5500}
                                    errors={errors}
                                    name={"payable"}
                                    register={register}
                                    lable='Payable Amount'
                                    placeholder="Enter payable amount"
                                />
                                <br />

                                <SelectInput
                                defaultValue={isForUpdation ? state?.paymentStatus : "pending"}
                                options={paymentStatusOptions}
                                error={errors}
                                label={"Payment Status"}
                                name={"paymentStatus"}
                                register={register}
                                placeholder='Select payment status'
                                />

                                <br />
                                <TextInput
                                isRequired={false}
                                errors={errors}
                                name={"packageComment"}
                                register={register}
                                lable='Comment'
                                placeholder="Enter a meaning full message..."
                                />
                                <br />
                            </div>
                        </section>
                <br />



                <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                            <Clock3 size={21} />
                        </div>

                        <div>
                            <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                                Package Dates
                            </h2>
                            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                                Select starting and ending dates for package
                            </p>
                        </div>
                    </div>
                    <div>

                            <DateInput
                            name={"startingDate"}
                            register={register}
                            errors={errors}
                            label={"Starting Date"}
                            defaultValue={isForUpdation ? new Date(state?.startingDate).toLocaleDateString("en-CA") : date}
                            />

                            <br />

                            <DateInput
                            name={"endingDate"}
                            register={register}
                            errors={errors}
                            label={"Select Date"}
                            defaultValue={isForUpdation ? new Date(state?.endingDate).toLocaleDateString("en-CA") : new Date(new Date(date).setDate(new Date().getDate() + 7)).toLocaleDateString("en-CA")}
                            
                            />
                        <br />

                    </div>

                </section>

                <br />





                <div className='flex mt-5 justify-end'>
                    <div className='w-1/2'>
                        <CustomButton
                            name={isForUpdation ? "Save Changes" : 'Book'}
                            type='submit'

                        />
                    </div>
                </div>

                <br />
                {
                    error?.length > 0 &&
                    <ErrorMessage message={error} />
                }

            </form>
        </div>
    )
}

export { PackageForm }