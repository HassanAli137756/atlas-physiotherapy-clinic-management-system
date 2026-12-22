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
import { Clock3 } from 'lucide-react'


const timesOptions =
    [
        {
            label: "10:00:AM",
            value: "10:00:AM"
        },
        {
            label: "10:00:AM",
            value: "10:30:AM"
        },
        {
            label: "11:00:AM",
            value: "11:00:AM"
        },
        {
            label: "11:30:AM",
            value: "11:30:AM"
        },
        {
            label: "12:00:PM",
            value: "12:00:PM"
        },
        {
            label: "12:30:PM",
            value: "12:30:PM"
        },
        {
            label: "01:00:PM",
            value: "01:00:PM"
        },
        {
            label: "01:30:PM",
            value: "01:30:PM"
        },
        {
            label: "02:00:PM",
            value: "02:00:PM"
        },
        {
            label: "02:30:PM",
            value: "02:30:PM"
        },
        {
            label: "03:00:PM",
            value: "03:00:PM"
        },
        {
            label: "03:30:PM",
            value: "03:30:PM"
        },
        {
            label: "04:00:PM",
            value: "04:00:PM"
        },
        {
            label: "04:30:PM",
            value: "04:30:PM"
        },
        {
            label: "05:00:PM",
            value: "05:00:PM"
        },
        {
            label: "05:30:PM",
            value: "05:30:PM"
        },
        {
            label: "06:00:PM",
            value: "06:00:PM"
        },
        {
            label: "06:30:PM",
            value: "06:30:PM"
        },
        {
            label: "07:00:PM",
            value: "07:00:PM"
        },
        {
            label: "07:30:PM",
            value: "07:30:PM"
        },
        {
            label: "08:00:PM",
            value: "08:00:PM"
        },
        {
            label: "08:30:PM",
            value: "08:30:PM"
        }
    ]

function UpdateAppointmentTimeForm(
    {
        appointmentDetails = {},
        doctorList = [],
    }
) {

    console.log("doctorList", doctorList, appointmentDetails);
    

    const { handleSubmit, formState: { errors }, register } = useForm();
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();
    let { data, error, loading, request, setError, setData, setLoading } = useAxios();

    const removeMsg = (isNavigate) => {
        setTimeout(() => {
            setMsg("");
            isNavigate ? navigate("/searcher") : null;
        }, 500);
    }

    const updateAppointment = async (formData) => {

        console.log("appointmentDetails: ", appointmentDetails);

        console.log("formData: ", formData);


        if (!appointmentDetails?.appointmentId) {
            setError("Appointment id is not provided")
            return;
        }

        if (!formData?.["time"] || !formData?.["date"]) {
            setError("Please provide a valid time and date for appointment");
            return;
        }

        formData =
        {
            ...formData,
            appointmentId: appointmentDetails?.appointmentId

        }


        console.log("formData: ", formData);



        await request("/appointments/update-appointment-times", "patch", formData)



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
                <SelectInput
                defaultValue={appointmentDetails?.time}
                options={timesOptions}
                error={errors}
                label={"Select Time"}
                name={"time"}
                register={register}
                placeholder='Please enter time according to time format of all appointments'
            />

                <br />

                 <div>
              <label className="p-2 block text-sm font-medium text-gray-700">
                <div className='flex justify-start'>
                    <div>
                        Select Date
                    </div>
                </div>

                <div className="relative">
                  <Clock3
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="date"
                    defaultValue={new Date(appointmentDetails?.date).toLocaleDateString("en-CA")}
                    {...register("date", {required: true})}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-700 outline-none transition hover:border-emerald-400 hover:bg-white hover:ring-2 hover:ring-emerald-100"
                  />
                </div>
              </label>
            </div>

                <br />


                {
                    doctorList?.length > 0 &&
                    <SelectInput
                        isRequired={!appointmentDetails?.isPackageSession}
                        isDisabled={appointmentDetails?.isPackageSession}
                        defaultValue={appointmentDetails?.doctor?._id}
                        options={doctorList}
                        error={errors}
                        label={"Select Doctor"}
                        name={"doctor"}
                        register={register}
                        placeholder='Select a doctor for treatement'
                    />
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
        </div>
    )
}

export { UpdateAppointmentTimeForm }