import React from 'react'
import { useLocation } from 'react-router-dom'
import { CreditCard } from 'lucide-react'
import { ExpenseForm } from '../forms/ExpenseForm'




function ExpenseAdditionAndUpdation() {


    const { state } = useLocation()
    const expenseDetails = state?.expenseDetails || {}
    const isForUpdation = state?.isForUpdation || false


    return (
        <div className='relative'>
            
                <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                            <CreditCard size={21} />
                        </div>

                        <div>
                            <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                                Expense Details
                            </h2>
                            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                                Provide expense details to record a better expense.
                            </p>
                        </div>
                    </div>
                    
                    <div>
                        <ExpenseForm
                        isForUpdation={isForUpdation}
                        expenseDetails={expenseDetails}
                        />
                    </div>
                    
                </section>



                <br />




        </div>
    )
}

export { ExpenseAdditionAndUpdation }

