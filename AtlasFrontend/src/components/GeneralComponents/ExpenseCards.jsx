
import {
  Wallet,
  CalendarDays,
  Pencil,
  Trash2,
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const ExpenseCards = ({ expenses = []}) => {

    const navigate = useNavigate()

  return (
    <div>
      {expenses.length === 0 ? (

        // Empty State
        <div className="flex flex-col items-center justify-center py-12 px-4 rounded-xl border border-dashed border-gray-200 bg-white">

          <div className="h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Wallet size={23} />
          </div>

          <h3 className="text-sm font-semibold text-gray-700 mt-3">
            No Expenses Found
          </h3>

          <p className="text-sm text-gray-500 mt-1 text-center">
            No expense cards found with the given filters.
          </p>

        </div>

      ) : (

        // Expense Cards
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

          {expenses.map((expense) => (

            <div
              key={expense._id}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
            >

              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">

                <div>
                  <h3 className="text-base font-semibold text-gray-800">
                    {expense.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {expense.expenseType === "clinical"
                      ? "Clinical Expense"
                      : "Non-Clinical Expense"}
                  </p>
                </div>

                <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-600">
                  <Wallet size={20} />
                </div>

              </div>

              {/* Expense Amount */}
              <div className="mt-5">
                <p className="text-xs font-medium text-gray-500">
                  Expense Amount
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mt-1">
                  Rs. {Number(expense.ammount).toLocaleString("en-PK")}
                </h2>
              </div>

              {/* Spending Date */}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">

                <CalendarDays size={16} className="text-gray-400" />

                <span className="text-sm text-gray-500">
                  {new Date(expense.spendingDate).toLocaleDateString("en-GB")}
                </span>

              </div>

              {/* Description */}
              {expense.description && (
                <p className="text-sm text-gray-500 mt-3">
                  {expense.description}
                </p>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-2 mt-4">

                <button
                  type="button"
                  onClick={() => navigate("/expense-addition-updation", {state: {expenseDetails: expense, isForUpdation: true}})}
                  className="p-2 rounded-lg text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  title="Edit Expense"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/delete-expense", {state: expense})}
                  className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                  title="Delete Expense"
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>

          ))}

        </div>

      )}
    </div>
  );
};

export {ExpenseCards};
