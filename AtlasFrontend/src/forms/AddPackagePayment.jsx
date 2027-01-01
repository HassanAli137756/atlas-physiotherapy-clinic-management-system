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
import { useLocation, useNavigate } from 'react-router-dom'
import { CalendarDays, CreditCard } from 'lucide-react'
import { DateInput } from '../utils/DateInput'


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


function AddPackagePaymentForm(
    {

    }
) {


    const RTKUser = useSelector(state => state.userReducer.userInfo);
    const { handleSubmit, formState: { errors }, register } = useForm();
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();
    let { data, error, loading, request, setError, setData, setLoading } = useAxios();
    const { state } = useLocation()
    const paymentDetails = state?.paymentDetails || {}
    const isForUpdation = state?.isForUpdation || false

    const [paymentWay, setPaymentWay] = useState(paymentDetails?.paymentWay)

    


    const removeMsg = (isNavigate) => {
        setTimeout(() => {
            setMsg("");
            isNavigate ? navigate(paymentDetails?.packageId ? ("/package-details", { state: { packageId: isForUpdation ? paymentDetails?.packageId : state?.paymentDetails?.packageId } }) : navigate("/payment-searcher")) : null;
        }, 500);
    }

    console.log("state in add package payment form", state, isForUpdation);


    const addPayment = async (formData) => {

        console.log("paymentDetails: ", paymentDetails);

        if (!paymentDetails?.paymentId && isForUpdation) {
            setError("Payment id is not provided")
            return;
        }


        formData =
        {
            ...formData,
            paymentId: paymentDetails?.paymentId

        }


        console.log("formData: ", formData);



        if (isForUpdation) {
            await request("/appointments/update-payment", "patch", formData)

        }
        else {
            if (!paymentDetails?.packageId) {
                console.log("paymentDetails", paymentDetails)
                setError("No package id provide")
                return;
            }

            await request("/package/add-package-payment", "post", { ...formData, ...state?.paymentDetails })

        }


    }



    useEffect(() => {

        if (!isForUpdation && (!paymentDetails?.generalPatientInfo?.patientName || !paymentDetails?.generalPatientInfo?.cellNo)) {
            setError("Patient general info not provided")
        }

        if (data?._id?.length > 0) {
            setMsg(isForUpdation ? "Payment has updated successfully" : "Payment added successfullly")
            removeMsg(true)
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
                onSubmit={handleSubmit(addPayment)}>
                {
                    loading &&
                    (<Loading />)
                }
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


                        {
                            !isForUpdation &&
                            <div>
                                <TextInput
                                    isDisabled={true}
                                    defaultValue={paymentDetails?.generalPatientInfo?.patientName || "No data provided."}
                                    name={"name"}
                                    lable="Patient's Name"
                                    placeholder="Enter patient name..."
                                />
                                <br />
                                <TextInput
                                    isDisabled={true}
                                    defaultValue={paymentDetails?.generalPatientInfo?.cellNo || "No data provided."}
                                    name={"cellNo"}
                                    lable='Phone No'
                                    placeholder="Enter patient name..."
                                />
                                <br />
                                <TextInput
                                    isDisabled={true}
                                    defaultValue={paymentDetails?.generalPatientInfo?.email || "No data provided."}
                                    name={"email"}
                                    lable="Patient's Email"
                                    placeholder="Enter patient name..."
                                />
                                <br />
                            </div>
                        }

                        <TextInput
                            type='Number'
                            defaultValue={paymentDetails?.payable}
                            isRequired={false}
                            errors={errors}
                            name={"payable"}
                            register={register}
                            lable='Payable Amount'
                            placeholder="Enter payable amount"
                        />
                        <br />

                        <TextInput
                            defaultValue={paymentDetails?.paid}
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
                            defaultValue={paymentDetails?.paymentWay || "cash"}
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
                                    defaultValue={paymentDetails?.paymentAccount || "easyPaisa"}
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
                            defaultValue={new Date(paymentDetails?.demandingDate || new Date()).toLocaleDateString("en-CA")}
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
                                        defaultValue={new Date(paymentDetails?.paymentDate || new Date()).toLocaleDateString("en-CA")}
                                    />
                                    <br />
                                </div>


                        <SelectInput
                            defaultValue={paymentDetails?.paymentStatus || "paid"}
                            options={paymentStatusOptions}
                            error={errors}
                            label={"Payment Status"}
                            name={"paymentStatus"}
                            register={register}
                            placeholder='Select if patient payment pending or paid'
                        />
                        <br />

                        <TextInput
                            defaultValue={paymentDetails?.comment}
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



                <br />



                <div className='flex mt-5 justify-end'>
                    <div className='w-1/2'>
                        <CustomButton
                            name={isForUpdation ? "Save Changes" : "Add Payment"}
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

export { AddPackagePaymentForm }

