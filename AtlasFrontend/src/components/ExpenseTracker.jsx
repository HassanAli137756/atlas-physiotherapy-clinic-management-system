import { Plus } from 'lucide-react'
import React from 'react'
import { ExpenseForm } from '../forms/ExpenseForm'
import { ExpenseSearcher } from './ExpenseSearcher'
import { useNavigate } from 'react-router-dom'

function ExpenseTracker() {
  const navigate = useNavigate()
  return (
    <div>
<div className="space-y-5">

  {/* Section Header */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <div>
      <h2 className="text-lg font-semibold text-gray-800">
        Expense Overview
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        Monitor and manage clinic expenses
      </p>
    </div>

    <button
    onClick={() => navigate("/expense-addition-updation")}
      className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 transition"
    >
      <Plus size={17} />
      Add Expense
    </button>
  </div>

  {/* Expense Filters */}
  <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
    <h3 className="text-sm font-semibold text-gray-700">
      Expense Summary
    </h3>

  </div>
    <ExpenseSearcher />

  {/* Expense Cards will be rendered here later */}
  {/* Pass expense cards as props to the cards component */}

</div>
</div>
  )
}

export {ExpenseTracker}