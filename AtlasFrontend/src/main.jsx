import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import "./App.css"
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './Redux/store'
import {Layout} from './Routing/Layout'
import {Searcher} from './components/Searcher'
import {PackageSearcher} from './components/PackageSearcher'



import {AdminLayout} from './Routing/AdminLayout'



import {PatientLayout} from './Routing/PatientLayout'
import {PatientAppointments} from './components/Patient/PatientAppointment'
import {PatientHistory} from './components/Patient/PatientHistory'
import {PatientHome} from './components/Patient/PatientHome'
import {PatientPayments} from './components/Patient/PatientPayments'


import {DoctorLayout} from './Routing/DoctorLayout'
import {DoctorAppointments} from './components/Doctor/DoctorAppointments'
import {DoctorHome} from './components/Doctor/DoctorHome'
import {DoctorPayments} from './components/Doctor/DoctorPayments'
import {TimeManagement} from './components/Doctor/TimeManagement'
import { UpdateExistingTimes } from './components/GeneralComponents/UpdateExistingTime'
import { AddNewTime } from './components/GeneralComponents/AddNewTime'



import {ReceptionistLayout} from './Routing/ReceptionistLayout'
import {ReceptionistAppointments} from './components/Receptionist/ReceptionistAppointments'
import {ReceptionistHome} from './components/Receptionist/ReceptionistHome'
import {ReceptionistPayments} from './components/Receptionist/ReceptionistPayments'




import { AuthorizedLayout } from './Routing/AuthorizedLayout'
import { BookAppointment } from './components/Appointment'
import { CreateProfile } from './components/CreateProfile'
import { UpdatePassword } from './authServices/UpdatePassword'
import { UpdateProfile } from './authServices/UpdateProfile'



import { UnauthorizedLayout } from './Routing/UnauthorizedLayout'
import { Login } from './authServices/Login'
import { Register } from './authServices/Register'
import { UpdateAppointment } from './components/UpdateAppointment'
import { ProfileSearcher } from './components/ProfileSearcher'
import { Settings } from './components/Settings'
import { Profile } from './components/Profile'
import App from './App'
import { NonPatientLayout } from './Routing/NonPatientLayout'
import { BookPackage } from './components/BookPackage'
import { PackageDetails } from './components/PackgeDetails'
import { AddPackagePaymentForm } from './forms/AddPackagePayment'
import { DeleteAppointment } from './components/GeneralComponents/DeleteAppointment'
import { PaymentSearcher } from './components/PaymentSearcher'
import { DoctorBasedPaymentSearcher } from './components/DoctorBasedPaymentSearcher'
import { ExpenseAdditionAndUpdation } from './components/ExpenseAdditionAndUpdation'
import { ExpenseTracker } from './components/ExpenseTracker'
import { DeleteExpense } from './components/GeneralComponents/DeleteExpense'
import DeletePaymentCard from './components/GeneralComponents/DeletePayment'
import { QuickActions } from './components/QuickActions'

const router = createBrowserRouter(

  createRoutesFromElements(


    <Route path='' element={<Layout />}>

      <Route element={<AuthorizedLayout />} >

        <Route path="/appointment-searcher" element={<Searcher />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        <Route path="/update-profile" element={<UpdateProfile />} />
        <Route path="/update-appointment" element={<UpdateAppointment />} />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route path="/profile-searcher" element={<ProfileSearcher />} />
        <Route path="/package-searcher" element={<PackageSearcher />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/my-profile" element={<Profile />} />
        <Route path="/payment-searcher" element={<PaymentSearcher />} />
        
      </Route>


      <Route element={<NonPatientLayout />} >

        <Route path="/book-package" element={<BookPackage />} />
        <Route path="/quick-actions" element={<QuickActions />} />
        <Route path="/package-details" element={<PackageDetails />} />
        <Route path="/add-package-payment" element={<AddPackagePaymentForm />} />
        <Route path="/delete-appointment" element={<DeleteAppointment />} />
        <Route path="/doctor-based-payment-searcher" element={<DoctorBasedPaymentSearcher />} />
        <Route path="/expense-addition-updation" element={<ExpenseAdditionAndUpdation />} />
        <Route path="/expense-tracker" element={<ExpenseTracker />} />
        <Route path="/delete-expense" element={<DeleteExpense />} />
        <Route path="/delete-payment" element={<DeletePaymentCard />} />
        
      </Route>




      <Route element={<UnauthorizedLayout />} >

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
      </Route>




      <Route element={<PatientLayout />} >

        <Route path="/patient-appointment" element={<PatientAppointments />} />
        <Route path="/patient-history" element={<PatientHistory />} />
        <Route path="/patient-home" element={<PatientHome />} />
        <Route path="/patient-payments" element={<PatientPayments />} />

      </Route>





      <Route element={<DoctorLayout />} >

        <Route path="/doctor-appointment" element={<DoctorAppointments />} />
        <Route  path="/doctor-home" element={<DoctorHome />} />
        <Route path="/doctor-payment" element={<DoctorPayments />} />
        <Route path="/doctor-time-management" element={<TimeManagement />} />
        <Route path="/update-existing-time" element={<UpdateExistingTimes />} />
        <Route path="/add-new-time" element={<AddNewTime />} />

      </Route>






      <Route element={<ReceptionistLayout />} >

        <Route path="/receptionist-appointment" element={<ReceptionistAppointments />} />
        <Route  path="/receptionist-home" element={<ReceptionistHome />} />
        

      </Route>






      <Route element={<AdminLayout />} >

        

      </Route>



    </Route>
  )
)



createRoot(
  document.getElementById('root')
).render(
    <Provider store={store}>
    <RouterProvider router={router} />
    {/* <App /> */}
    </Provider>
)