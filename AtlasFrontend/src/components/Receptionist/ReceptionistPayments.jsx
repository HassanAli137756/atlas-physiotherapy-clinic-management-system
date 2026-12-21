import React, { useEffect, useState } from "react";
import { Search, RotateCcw, SlidersHorizontal, CalendarDays, Clock3 } from "lucide-react";
import { SelectInput } from "../../utils/CustomSelectInput";
import { TextInput } from "../../utils/TextInput";

import { useDispatch, useSelector } from "react-redux";
import { useAxios } from "../../useAxios";
import { DoctorList } from "../GeneralComponents/DoctorList";
import { useForm } from "react-hook-form";
import { Loading } from "../../utils/Loading";
import { CustomButton } from "../../utils/CustomButton";
import { ErrorMessage } from "../../utils/ErrorMessage";
import { AppointmentCards } from "../GeneralComponents/AppointmetCards";
import { SessionBasedPaymentDetails } from "../GeneralComponents/SessionBasedPaymentDetails";
import { GeneralPaymentCards } from "../GeneralComponents/GeneralPaymentCards";
import { useNavigate } from "react-router-dom";
import {DateInput} from "../../utils/DateInput";
import { setFields } from "../../Redux/searcherSlice";
import { GeneralPayments } from "../GeneralComponents/GeneralPayments";
import { GeneralPaymentSearcher } from "../GeneralComponents/GeneralPaymentSearcher";

let startingDefault = new Date()
let endingDefault = new Date()
startingDefault.setDate((startingDefault.getDate() - startingDefault.getDay()) + 1)
endingDefault.setDate(startingDefault.getDate() + 5)
const paymentStatusOptions =
    [
      {
        value: " ",
        label: "For both paid and up-paid"
      },
      {
        value: "paid",
        label: "Paid"
      },
      {
        value: "pending",
        label: "pending"
      },
  ]
const treatmentStatusOptions =
    [
      {
        value: " ",
        label: "For both pending and done"
      },
      {
        value: "done",
        label: "Done"
      },
      {
        value: "pending",
        label: "Pending"
      },
  ]
const sessionOptions =
    [
      {
        value: " ",
        label: "For all sessions"
      },
      {
        value: "physio",
        label: "Physiotherapy"
      },
      {
        value: "cupping",
        label: "Cupping"
      },
      {
        value: "checkUp",
        label: "Check Up"
      },
      {
        value: "dryNeedling",
        label: "Dry-Needling"
      },
  ]
const dateFilterOptions =
    [
      {
        value: false,
        label: "Customized Date"
      },
      {
        value: true,
        label: "All Dates"
      },
  ]



const ReceptionistPayments = (
  {

    showProfile = false,
    showPatientName = false,
    showEmail = false,
    showSelectDoctor = false,
    showCellNo = false,

    className = "",
  }) => {




  




  return (
    <div>
    
    <GeneralPaymentSearcher />
    </div>
  );
};

export { ReceptionistPayments };