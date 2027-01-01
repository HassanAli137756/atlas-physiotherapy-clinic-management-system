import React, { useEffect, useState } from 'react'
import { TextInput } from '../utils/TextInput'
import { CustomButton } from '../utils/CustomButton'
import { useForm } from 'react-hook-form'
import { useAxios } from '../useAxios'
import { Loading } from '../utils/Loading'
import { ErrorMessage } from '../utils/ErrorMessage'
import { useDispatch, useSelector } from 'react-redux'
import { SelectInput } from '../utils/CustomSelectInput'
import { ScreenBlankError } from '../utils/ScreenBlankError'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, CreditCard } from 'lucide-react'
import { DateInput } from '../utils/DateInput'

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


const paymentStatusOptions =
    [
        {
            label: "Pending",
            value: "pending"
        },
        {
            label: "Paid",
            value: "paid"
        }
    ]


const statusOptions =
    [
        {
            label: "Pending",
            value: "pending"
        },
        {
            label: "Completed",
            value: "done"
        }
    ]


const paymentWayOptions =
    [
        {
            label: "Cash",
            value: "cash"
        },
        {
            label: "Online Payment",
            value: "online"
        }
    ]

const paymentAccountOptions =
    [
        {
            label: "Easy Paisa",
            value: "easyPaisa"
        },
        {
            label: "Jazz Cash",
            value: "jazzCash"
        },
        {
            label: "Meezan Bank",
            value: "meezan"
        },
        {
            label: "Bank Al Habib",
            value: "bankAlHabib"
        }
    ]

function UpdateAppointmentDetailsForm(
    {
        appointmentDetails = {},
    }
) {


    const RTKUser = useSelector(state => state.userReducer.userInfo);
    const { handleSubmit, formState: { errors }, register } = useForm();
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();
    let { data, error, loading, request, setError, setData, setLoading } = useAxios();
    
    
    const [paymentWay, setPaymentWay] = useState(appointmentDetails?.paymentWay)
    

    const removeMsg = (isNavigate) => {
        setTimeout(() => {
            setMsg("");
            isNavigate ? navigate("/appointment-searcher") : null;
        }, 500);
    }

    console.log("appointmentDetails", appointmentDetails);
    

    const updateAppointment = async (formData) => {

        console.log("appointmentDetails: ", appointmentDetails);

        if (!appointmentDetails?.appointmentId) {
            setError("Appointment id is not provided")
            return;
        }

        if (
            [
                formData?.["patientName"],
                formData?.["cellNo"],
            ].some(field => !field || field?.trim() == "")
        ) {
            setError("Please provide patient's name and cell number");
            return;
        }

        formData =
        {
            ...formData,
            appointmentId: appointmentDetails?.appointmentId

        }


        console.log("formData: ", formData);



        await request("/appointments/update-appointment-details", "patch", formData)



    }



    useEffect(() => {

        if (data?._id?.length > 0) {
            setMsg("Appointment has updated successfully")
            removeMsg()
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
                onSubmit={handleSubmit(updateAppointment)}>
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
                                Appointment Details
                            </h2>
                            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                                Patient and treatment information
                            </p>
                        </div>
                    </div>
                    <br />
                    <br />
                    <TextInput
                    defaultValue={appointmentDetails?.fullName}
                    errors={errors}
                    name={"patientName"}
                    register={register}
                    lable='Patient Name'
                    placeholder="Enter patient's name"
                />

                <br />

                <TextInput
                    defaultValue={appointmentDetails?.email}
                    errors={errors}
                    name={"email"}
                    isRequired={false}
                    register={register}
                    lable='Email'
                    placeholder="Enter patient's email"
                />
                <br />

                <TextInput
                    defaultValue={appointmentDetails?.cellNo}
                    errors={errors}
                    name={"cellNo"}
                    register={register}
                    lable='Phone Number'
                    placeholder="Enter patient's phone number"
                    />
                    <br />


                    

                    <SelectInput
                        defaultValue={appointmentDetails?.treatmentStatus}
                        options={statusOptions}
                        error={errors}
                        label={"Appointment Status"}
                        name={"treatmentStatus"}
                        register={register}
                        placeholder='Select an appointment status'
                    />
                    <br />

                    {
                        appointmentDetails?.isPackageSession &&
                        <div>
                            <TextInput
                                type='Number'
                                defaultValue={appointmentDetails?.sessionNumber}
                                isRequired={false}
                                errors={errors}
                                name={"sessionNumber"}
                                register={register}
                                lable='Session Number'
                                placeholder="Enter payable amount"
                            />
                            <br />
                        </div>
                    }





                    <SelectInput
                        isDisabled={appointmentDetails?.isPackageSession}
                        defaultValue={appointmentDetails?.forSession}
                        options={sessionTypes}
                        error={errors}
                        label={"Select Session Type"}
                        name={"forSession"}
                        register={register}
                        placeholder='Select a session type for treatement'
                    />

                    <TextInput
                        defaultValue={appointmentDetails?.appointmentComment}
                        isRequired={false}
                        errors={errors}
                        name={"appointmentComment"}
                        register={register}
                        lable='Comment'
                        placeholder="Enter a meaning full message..."
                    />
                    <br />

                    {
                        appointmentDetails?.isPackageSession &&
                        <div className='flex justify-start'>
                            <p className='text-sm text-gray-600 '>
                                This session is included in package, so can't change assigned session type.
                            </p>
                        </div>
                    }



                
                </section>

                <br />

                {
                    (RTKUser?.userData?.role !== "patient" && !appointmentDetails?.isPackageSession) &&
                    (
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
                                        Appointment charges and payment information
                                    </p>
                                </div>
                            </div>
                            <div>


                                <TextInput
                                type='Number'
                                defaultValue={appointmentDetails?.payable}
                                isRequired={false}
                                errors={errors}
                                name={"payable"}
                                register={register}
                                lable='Payable Amount'
                                placeholder="Enter payable amount"
                            />
                            <br />

                            <TextInput
                                defaultValue={appointmentDetails?.paid}
                                type='Number'
                                isRequired={false}
                                errors={errors}
                                name={"paid"}
                                register={register}
                                lable='Paid Amount'
                                placeholder="Enter paid amount"
                            />
                            <br />


                                
                                <SelectInput
                                    onChange={(val) => setPaymentWay(val)}
                                    defaultValue={appointmentDetails?.paymentWay}
                                    options={paymentWayOptions}
                                    error={errors}
                                    label={"Payment Methode"}
                                    name={"paymentWay"}
                                    register={register}
                                    placeholder='Select if payment is paid online or cash'
                                />
                                <br />
                                {
                                    paymentWay == "online" &&
                                    <div>
                                        <SelectInput
                                            defaultValue={appointmentDetails?.paymentAccount || ""}
                                            options={paymentAccountOptions}
                                            error={errors}
                                            label={"Payment Account"}
                                            name={"paymentAccount"}
                                            register={register}
                                            placeholder='Select a payment account'
                                        />
                                        <br />
                                    </div>
                                }

                                    <DateInput
                                        defaultValue={new Date(appointmentDetails?.demandingDate || new Date()).toLocaleDateString("en-CA")}
                                        errors={errors}
                                        register={register}
                                        name={"demandingDate"}
                                        isRequired={true}
                                        label={"Demanding Date"}
                                    />
                                <br />

                                
                                        <div>


                                            <DateInput
                                                errors={errors}
                                                register={register}
                                                name={"paymentDate"}
                                                isRequired={true}
                                                label={"Paying Date"}
                                                defaultValue={new Date(appointmentDetails?.payingDate
                                                    || new Date()).toLocaleDateString("en-CA")}
                                            />
                                            <br />
                                        </div>
                                

                                    <SelectInput
                                        defaultValue={appointmentDetails?.paymentStatus}
                                        options={paymentStatusOptions}
                                        error={errors}
                                        label={"Payment Status"}
                                        name={"paymentStatus"}
                                        register={register}
                                        placeholder='Select if patient payment pending or paid'
                                    />
                                <br />
                                <TextInput
                                    defaultValue={appointmentDetails?.paymentComment}
                                    isRequired={false}
                                    errors={errors}
                                    name={"paymentComment"}
                                    register={register}
                                    lable='Comment'
                                    placeholder="Enter a meaning full message..."
                                />
                                <br />

                            </div>
                        </section>
                    )
                }

                {
                    appointmentDetails?.isPackageSession &&
                    <div className='flex justify-start'>
                        <p className='text-sm text-gray-600 '>
                            This is session is included in package, so can't change assigned doctor.
                        </p>
                    </div>
                }


                <br />



                <div className='flex mt-5 justify-end'>
                    <div className='w-1/2'>
                        <CustomButton
                            name={"Save Changes"}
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

{/*             
            <div>
                <form
                className='relative'
                onSubmit={handleSubmit(bookTime)}>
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
                                Appointment Details
                            </h2>
                            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                                Patient and treatment information
                            </p>
                        </div>
                    </div>
                    <br />
                    <br />
                    <TextInput
                    defaultValue={appointmentDetails?.fullName}
                    errors={errors}
                    name={"patientName"}
                    register={register}
                    lable='Patient Name'
                    placeholder="Enter patient's name"
                />

                <br />

                <TextInput
                    defaultValue={appointmentDetails?.email}
                    errors={errors}
                    name={"email"}
                    isRequired={false}
                    register={register}
                    lable='Email'
                    placeholder="Enter patient's email"
                />
                <br />

                <TextInput
                    defaultValue={appointmentDetails?.cellNo}
                    errors={errors}
                    name={"cellNo"}
                    register={register}
                    lable='Phone Number'
                    placeholder="Enter patient's phone number"
                />
                <br />

                <TextInput
                    defaultValue={appointmentDetails?.diagnoses}
                    isRequired={false}
                    errors={errors}
                    name={"diagnoses"}
                    register={register}
                    lable='Diagnoses'
                    placeholder="Briefly describe problem or diseases of patient"
                />
                <br />



                </section>

                <br />

                {
                    (RTKUser?.userData?.role !== "patient" && !appointmentDetails?.isPackageSession) &&
                    (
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
                                        Appointment charges and payment information
                                    </p>
                                </div>
                            </div>
                            <div>


                                <TextInput
                                type='Number'
                                defaultValue={appointmentDetails?.paymentId?.payable}
                                isRequired={false}
                                errors={errors}
                                name={"payable"}
                                register={register}
                                lable='Payable Amount'
                                placeholder="Enter payable amount"
                            />
                            <br />

                            <TextInput
                                defaultValue={appointmentDetails?.paymentId?.paid}
                                type='Number'
                                isRequired={false}
                                errors={errors}
                                name={"paid"}
                                register={register}
                                lable='Paid Amount'
                                placeholder="Enter paid amount"
                            />
                            <br />


                                
                                <SelectInput
                                    defaultValue={appointmentDetails?.paymentId?.paymentWay}
                                    options={paymentWayOptions}
                                    error={errors}
                                        label={"Payment Methode"}
                                        name={"paymentWay"}
                                        register={register}
                                        placeholder='Select if payment is paid online or cash'
                                    />
                                    <br />

                                    <DateInput
                                        defaultValue={new Date(appointmentDetails?.paymentId?.demandingDate).toLocaleDateString("en-CA")}
                                        errors={errors}
                                        register={register}
                                        name={"paymentDemandingDate"}
                                        isRequired={true}
                                        label={"Demanding Date"}
                                    />
                                    <br />

                                    <DateInput
                                        errors={errors}
                                        register={register}
                                        name={"paymentPayingDate"}
                                        isRequired={true}
                                        label={"Paying Date"}
                                        defaultValue={new Date(appointmentDetails?.paymentId?.paymentDate).toLocaleDateString("en-CA")}
                                    />
                                    <br />

                                    <SelectInput
                                        defaultValue={appointmentDetails?.paymentId?.paymentStatus}
                                        options={paymentStatusOptions}
                                        error={errors}
                                        label={"Payment Status"}
                                        name={"paymentStatus"}
                                        register={register}
                                        placeholder='Select if patient payment pending or paid'
                                    />
                                    <br />

                            </div>
                        </section>
                    )
                }

                <br />



                <br />

            </form>
            </div> */}


        </div>
    )
}

export { UpdateAppointmentDetailsForm }

