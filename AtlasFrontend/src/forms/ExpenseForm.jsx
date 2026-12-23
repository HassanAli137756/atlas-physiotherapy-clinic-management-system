import React, { useEffect, useState } from 'react'
import { TextInput } from '../utils/TextInput'
import { CustomButton } from '../utils/CustomButton'
import { useForm } from 'react-hook-form'
import { Loading } from '../utils/Loading'
import { useAxios } from '../useAxios'
import { ErrorMessage } from '../utils/ErrorMessage'
import { useLocation } from 'react-router-dom'
import { ScreenBlankError } from '../utils/ScreenBlankError'
import { SelectInput } from '../utils/CustomSelectInput'
import { DateInput } from '../utils/DateInput'

const expenseTypes =
    [
        {
            label: "Related with clinic expenditures",
            value: "clinical"
        },
        {
            label: "Related with non clinical expenditures",
            value: "nonClinical"
        },
    ]

function ExpenseForm(
{
    forUpdation=false,
    expenseDetails={}
}
) {

    const { handleSubmit, formState: { errors }, register } = useForm()
    let { data, error, loading, request, setData, setError } = useAxios()
    const [msg, setMsg] = useState("")
    const {state} = useLocation()
    const isForUpdation = state?.isForUpdation || forUpdation
    const expenseData = expenseDetails || state?.expenseDetails


    const removeMsg = () => {
        setTimeout(() => {
            setMsg("")
        }, 1200);
    }


    
    const handleExpense = async (data) => {
        console.log("data: ", data?.["patientName"]);

        if(isForUpdation && !expenseData?._id)
        {
             setError("Please expense id")
            return;
        }

        if (
            [
                data?.["title"],
                data?.["spendingDate"],
                data?.["expenseType"],
            ].some(field => !field || field?.trim() == "")
        ) {
            setError("Please provide all fields without extra blank spaces")
            return;
        }

        if (!data?.ammount || Number(data?.ammount) <= 0) {
            setError("Please provide ammount greater than 0")
            return;
        }


        if(isForUpdation)
        {
            await request("/expense/update-expense", "patch", {...data, expenseId: expenseData?._id})
        }
        else
        {
            await request("/expense/add-expense", "post", data)
        }


    }


    useEffect(() => {
        if (!loading && data?._id) {
            setMsg("Profile has created, navigating to appointment form")
            removeMsg(true)
        }
    }, [data, error, loading])


    return (
        <form
            onSubmit={handleSubmit(handleExpense)}
        >

            {
                loading &&
                (<Loading />)
            }

            {
                msg &&
                (<ScreenBlankError msg={msg} />)
            }


            <TextInput
            defaultValue={expenseData?.title}
            errors={errors}
            name={"title"}
            register={register}
            lable='Title'
            placeholder='Enter a short title...'
            />

            <TextInput
                defaultValue={expenseData?.ammount}
                type='Number'
                errors={errors}
                name={"ammount"}
                register={register}
                lable='Spending Ammount'
                placeholder='Enter spending ammount'
            />

            <br />

            <DateInput 
            errors={errors}
            name={"spendingDate"}
            register={register}
            label='Spending Date'
            placeholder='Enter spending date'
            defaultValue={new Date(state?.spendingDate || new Date()).toLocaleDateString("en-CA")}

            />

            <br />

            <SelectInput
            defaultValue={expenseData?.expenseType || "Nonclinical"}
            errors={errors}
            label={"Expense Type"}
            name={"expenseType"}
            register={register}
            options={expenseTypes}
            placeholder='Select a relevant type'

            />

            <br />

            <TextInput
            isRequired={false}
            defaultValue={expenseData?.description}
            errors={errors}
            name={"description"}
            register={register}
            lable='Description'
            placeholder='Enter a detailed descripiton...'
            />

            <br />

            <div className='flex justify-end ml-3'>
                <CustomButton
                name={isForUpdation ? 'Save' : "Add"}
                type='submit'

            />
            </div>

            <br />
            {
                error?.length > 0 &&
                <ErrorMessage message={error} />
            }

        </form>
    )
}

export { ExpenseForm }