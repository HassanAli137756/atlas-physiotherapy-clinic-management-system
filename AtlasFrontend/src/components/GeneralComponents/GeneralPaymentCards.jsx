
import {
  UserRound,
  Stethoscope,
  Wallet,
  BadgeCheck,
  CalendarDays,
  Clock3,
  CreditCard,
  CheckCircle2,
  Package,
  ReceiptText,
  Pencil,
  Trash2,
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const GeneralPaymentCards = ({ payments = [] }) => {

  const navigate = useNavigate()

  const formatCurrency = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyles = {
    paid: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    cancelled: "bg-red-50 text-red-700",
  };

  return (
    <div className="w-full space-y-4">

      {payments.length > 0 ? (

        payments.map((payment) => (

          <div
            key={payment._id}
            className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 space-y-5 hover:border-emerald-200 transition-colors"
          >

            {/* Header */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <ReceiptText size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    Payment Record
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {payment.isPackagePayment
                      ? "Package Payment"
                      : "Individual Appointment Payment"}
                  </p>
                </div>

              </div>

              <span className={`flex items-center gap-1.5 w-fit px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${
                statusStyles[payment.paymentStatus] ||
                "bg-gray-100 text-gray-600"
              }`}>
                <CheckCircle2 size={14} />
                {payment.paymentStatus}
              </span>

            </div>

            {/* Patient & Doctor */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Patient */}

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
                  <UserRound size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">
                    Patient
                  </p>

                  <p className="text-sm font-semibold text-gray-800 mt-0.5 truncate">
                    {payment.userProfile?.name || "N/A"}
                  </p>

                  <p className="text-xs text-gray-500 mt-0.5">
                    {payment.userProfile?.cellNo || "N/A"}
                  </p>
                </div>

              </div>

              {/* Doctor */}

              <div className="flex items-center gap-3">

                {payment.doctor?.avatar ? (
                  <img
                    src={payment.doctor.avatar}
                    alt={payment.doctor.fullName}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
                    <Stethoscope size={19} />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">
                    Assigned Doctor
                  </p>

                  <p className="text-sm font-semibold text-gray-800 mt-0.5 truncate">
                    {payment.doctor?.fullName || "N/A"}
                  </p>
                </div>

              </div>

            </div>

            {/* Amount Summary */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              <div className="bg-gray-50 border border-gray-100 rounded-lg p-3.5">

                <div className="flex items-center gap-2 mb-2">
                  <Wallet size={17} className="text-amber-600" />

                  <p className="text-xs text-gray-500 font-medium">
                    Payable Amount
                  </p>
                </div>

                <p className="text-lg font-bold text-gray-800">
                  {formatCurrency(payment.payable)}
                </p>

              </div>

              <div className="bg-emerald-50/70 border border-emerald-100 rounded-lg p-3.5">

                <div className="flex items-center gap-2 mb-2">
                  <BadgeCheck size={17} className="text-emerald-700" />

                  <p className="text-xs text-emerald-700 font-medium">
                    Paid Amount
                  </p>
                </div>

                <p className="text-lg font-bold text-emerald-800">
                  {formatCurrency(payment.paid)}
                </p>

              </div>

            </div>

            {/* Payment Information */}

            <div className="grid mb-2 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-gray-100">

              <div className="flex items-center gap-2.5">

                <div className="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
                  <ActivityIcon />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Session Type
                  </p>

                  <p className="text-sm font-medium text-gray-800 capitalize mt-0.5">
                    {payment.forSession || "N/A"}
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-2.5">

                <div className="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
                  <CreditCard size={17} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Payment Method
                  </p>

                  <p className="text-sm font-medium text-gray-800 capitalize mt-0.5">
                    {payment.paymentWay ? `${payment.paymentWay}${payment?.paymentAccount ? "/"+payment?.paymentAccount : ""}` : "N/A"}
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-2.5">

                <div className="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
                  <CalendarDays size={17} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Payment Date
                  </p>

                  <p className="text-sm font-medium text-gray-800 mt-0.5">
                    {formatDate(payment.paymentDate)}
                  </p>
                </div>

              </div>


            </div>

            <div className="flex justify-end gap-2 mt-4">
            
                            <button

                            type="button"
                            onClick={() => navigate("/add-package-payment",
                              {
                                state:
                                {
                                  isForUpdation: true,
                                  paymentDetails:
                                  {
                                    ...payment,
                                    paymentId: payment?._id,
                                    packageId: payment?.packageId
                                  }
                                }
                              })}
                              className="p-2 rounded-lg text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                              title="Edit Expense"
                            >
                              <Pencil size={17} />
                            </button>
            
                            <button
                              type="button"
                              onClick={() => navigate("/delete-payment", {state: {paymentData: payment}})}
                              className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                              title="Delete Expense"
                            >
                              <Trash2 size={17} />
                            </button>
            
                          </div>

            {
                payment?.comment &&
                <div className="flex  justify-center">
                  <p className=" italic font-bold text-red-400 ">
                    {payment?.comment}
                  </p>
                </div>
              }

          </div>

        ))

      ) : (

        <div className="bg-white border border-gray-200 rounded-xl py-12 px-5 text-center">

          <div className="w-14 h-14 mx-auto rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mb-3">
            <ReceiptText size={25} />
          </div>

          <h3 className="text-sm font-semibold text-gray-800">
            No Payment Records
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            No payment records are available at the moment.
          </p>

        </div>

      )}

    </div>
  );
};

// Separate icon for session type
const ActivityIcon = () => <Package size={17} />;

export {GeneralPaymentCards};



/* 
Simple payment cards

import {
  UserRound,
  Stethoscope,
  Wallet,
  BadgeCheck,
  CalendarDays,
  Clock3,
  CreditCard,
  Package,
  Phone,
  ReceiptText,
} from "lucide-react";
import React from "react";

const GeneralPaymentCards = ({ payments = [] }) => {

  const formatCurrency = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyles = {
    paid: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    cancelled: "bg-red-50 text-red-700",
  };

  return (
    <div className="w-full space-y-4">

      {payments.length > 0 ? (

        payments.map((payment) => {

          const detailItems = [
            {
              label: "Patient Name",
              value: payment.userProfile?.name || "N/A",
              icon: UserRound,
            },
            {
              label: "Patient Contact",
              value: payment.userProfile?.cellNo || "N/A",
              icon: Phone,
            },
            {
              label: "Assigned Doctor",
              value: payment.doctor?.fullName || "N/A",
              icon: Stethoscope,
            },
            {
              label: "Session Type",
              value: payment.forSession || "N/A",
              icon: Package,
              capitalize: true,
            },
            {
              label: "Payable Amount",
              value: formatCurrency(payment.payable),
              icon: Wallet,
            },
            {
              label: "Paid Amount",
              value: formatCurrency(payment.paid),
              icon: BadgeCheck,
            },
            {
              label: "Payment Method",
              value: payment.paymentWay || "N/A",
              icon: CreditCard,
              capitalize: true,
            },
            {
              label: "Payment Date",
              value: formatDate(payment.paymentDate),
              icon: CalendarDays,
            },
            {
              label: "Demanding Date",
              value: formatDate(payment.demandingDate),
              icon: Clock3,
            },
            {
              label: "Payment Type",
              value: payment.isPackagePayment
                ? "Package Payment"
                : "Individual Payment",
              icon: ReceiptText,
            },
          ];

          return (
            <div
              key={payment._id}
              className="bg-white border border-gray-200 rounded-xl p-5 space-y-5 hover:border-emerald-200 transition-colors"
            >

              {/* Header 

//               <div className="flex items-center justify-between gap-3">

//                 <div className="flex items-center gap-3">

//                   <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
//                     <ReceiptText size={20} />
//                   </div>

//                   <div>
//                     <h3 className="text-sm font-semibold text-gray-800">
//                       Payment Record
//                     </h3>

//                     <p className="text-xs text-gray-500 mt-1">
//                       {formatDate(payment.createdAt)}
//                     </p>
//                   </div>

//                 </div>

//                 <span className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${
//                   statusStyles[payment.paymentStatus] ||
//                   "bg-gray-100 text-gray-600"
//                 }`}>
//                   {payment.paymentStatus}
//                 </span>

//               </div>

//               {/* Payment Details */

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-5 pt-4 border-t border-gray-100">

//                 {detailItems.map((item) => {
//                   const Icon = item.icon;

//                   return (
//                     <div
//                       key={item.label}
//                       className="flex items-start gap-3 min-w-0"
//                     >

//                       <div className="w-9 h-9 shrink-0 rounded-lg bg-gray-50 text-emerald-700 flex items-center justify-center">
//                         <Icon size={17} />
//                       </div>

//                       <div className="min-w-0">
//                         <p className="text-xs text-gray-500 mb-1">
//                           {item.label}
//                         </p>

//                         <p className={`text-sm font-semibold text-gray-800 break-words ${
//                           item.capitalize ? "capitalize" : ""
//                         }`}>
//                           {item.value}
//                         </p>
//                       </div>

//                     </div>
//                   );
//                 })}

//               </div>

//             </div>
//           );
//         })

//       ) : (

//         <div className="bg-white border border-gray-200 rounded-xl py-12 px-5 text-center">

//           <div className="w-14 h-14 mx-auto rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mb-3">
//             <ReceiptText size={25} />
//           </div>

//           <h3 className="text-sm font-semibold text-gray-800">
//             No Payment Records
//           </h3>

//           <p className="text-sm text-gray-500 mt-1">
//             No payment records are available at the moment.
//           </p>

//         </div>

//       )}

//     </div>
//   );
// };


// export {GeneralPaymentCards};
