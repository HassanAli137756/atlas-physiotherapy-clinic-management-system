import React, { useEffect, useState } from "react";
import { Search, SlidersHorizontal, CalendarDays, Clock3 } from "lucide-react";
import { SelectInput } from "../utils/CustomSelectInput";
import { TextInput } from "../utils/TextInput";

import {useSelector } from "react-redux";
import { useAxios } from "../useAxios";
import { useForm } from "react-hook-form";
import { Loading } from "../utils/Loading";
import { ErrorMessage } from "../utils/ErrorMessage";
import { AppointmentCards } from "./GeneralComponents/AppointmetCards";
import { useNavigate } from "react-router-dom";
import {DateInput} from "../utils/DateInput";
import { ExpenseCards } from "./GeneralComponents/ExpenseCards";
import { ExpenseSummary } from "./GeneralComponents/ExpenseSummery";

let startingDefault = new Date()
let endingDefault = new Date()
startingDefault.setDate((startingDefault.getDate() - startingDefault.getDay()) + 1)
endingDefault.setDate(startingDefault.getDate() + 5)

const expenseTypes =
    [
        {
            label: "For both clinic and non clinic related",
            value: " "
        },
        {
            label: "Related with clinic expenditures",
            value: "clinical"
        },
        {
            label: "Related with non clinical expenditures",
            value: "nonClinical"
        },
    ]

const ExpenseSearcher = () => {



  const [startingDate, setStartingDate] = useState(startingDefault.toLocaleDateString('en-CA'));
  const [endingDate, setEndingDate] = useState(endingDefault.toLocaleDateString('en-CA'));
  const navigate = useNavigate()
  

  

  const { register, handleSubmit, formState: { errors } } = useForm()
  let { data, error, loading, request, setError } = useAxios()
  const 
  {
    userData,
  }
  = useSelector(state => state.userReducer.userInfo)

  

  const separateRequiredFields = (data = {}) => {
    const reqFiedls = {}

    Object.keys(data).map(key => {
      if (data[key]?.trim() !== "") {
        reqFiedls[key] = data[key]
      }
    }
    )

    return reqFiedls
  }




  


  const fetchExpenses = async (data, isSettFields) => {


    let targettedFields = separateRequiredFields(data)


    console.log("starting date: ", startingDate);
    console.log("ending date: ", endingDate);
    

    targettedFields = 
      {
        ...targettedFields,
        startingDate,
        endingDate,
      }


    await request("/expense/expense-searcher", "post", targettedFields)

  

  }

  useEffect(() => {


    fetchExpenses()
  }, [])






  return (
    <div>
    <section
      className={`w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm`}
    >
      {
        loading &&
        <Loading />
      }
      

      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-gray-100 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <SlidersHorizontal size={21} />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold tracking-tight text-gray-900">
              Advanced Search
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Apply filters to find the expenses.
              </p>
            </div>
          </div>
        </div>

      <br />
      {/* Search Fields */}
      <div className=" border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
            <CalendarDays size={18} />
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">
              Payment Period
            </h2>

            <p className="text-xs text-gray-500">
              Select dates to calculate expense records.
            </p>
          </div>
        </div>
        <div className="p-3">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            
            <DateInput
            max={endingDate}
            label={"Starting Date"}
            defaultValue={startingDate}
            onChange={(date) => setStartingDate(date)}
            />
            
            <DateInput                  
            min={startingDate}
            label={"Ending Date"}
            defaultValue={endingDate}
            onChange={(date) => setEndingDate(date)}
            />

          </div>



        </div>
      </div>


      <form
        onSubmit={handleSubmit(fetchExpenses)}
        className="relative p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">


            <TextInput
            isRequired={false}
            errors={errors}
            name={"title"}
            register={register}
            placeholder='Enter a relevant title...'
            lable='Title'
            />




            {/* <br /> */}

            <SelectInput
            defaultValue={" "}
            errors={errors}
            label={"Expense Type"}
            name={"expenseType"}
            register={register}
            options={expenseTypes}
            placeholder='Select a relevant type'

            />

            {/* <br /> */}

            <TextInput
            isRequired={false}
                errors={errors}
                name={"description"}
                register={register}
                placeholder='Enter a relevant descripiton...'
                lable='Description'
            />

            {/* <br /> */}

        </div>
        
        {
          error?.length > 0 &&
          <div >
            <div className="flex justify-center" >
              <div>
                <ErrorMessage
                  message={error}
                />
              </div>
            </div>
          </div>
        }
        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-end">

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 sm:w-auto"
          >
            <Search size={17} />
            Search Records
          </button>
        </div>
      </form>
    </section>
    <br />

      {
        !loading && data &&
        <div>
          <ExpenseSummary
          netTotal={data?.overAllTotal?.ammount || 0}
          totalClinicalExpenses={data?.clinicalTotal?.ammount || 0}
          totalNonClinicalExpenses={data?.nonClinicalTotal?.ammount || 0}
          />


          <br />

          <ExpenseCards
            expenses={data?.expenseDocs}
          />

        </div>
    }


    </div>
  );
};

export { ExpenseSearcher };
