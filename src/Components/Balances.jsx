import React from 'react'
import { useState } from 'react'

const Balances = ({expenses}) => {
    
        let income = expenses.reduce((total,elem) => {
            if(elem.type === "Income"){
                total += Number(elem.amount)
                return total
            }
            return total
        },0)

        let expense = expenses.reduce((total,elem) => {
            if(elem.type === "Expense"){
                return total + Number(elem.amount)
            }
            return total
        },0)
        
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>

      <div className='bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow'>
        <p className='text-sm font-medium text-slate-500 uppercase tracking-wide'>
          Total Balance
        </p>
        <h1 className='text-3xl font-bold text-slate-900 mt-2'>
          ₹{income - expense}
        </h1>
      </div>

      <div className='bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow'>
        <p className='text-sm font-medium text-slate-500 uppercase tracking-wide'>
          Income
        </p>
        <h1 className='text-3xl font-bold text-green-600 mt-2'>
          ₹{income}
        </h1>
      </div>

      <div className='bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow'>
        <p className='text-sm font-medium text-slate-500 uppercase tracking-wide'>
          Expense
        </p>
        <h1 className='text-3xl font-bold text-red-500 mt-2'>
          ₹{expense}
        </h1>
      </div>

    </div>
  )
}

export default Balances