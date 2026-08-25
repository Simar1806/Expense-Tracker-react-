import React from 'react'

const Transactions = ({transaction , del}) => {
    
  return (
    <div className='w-full flex items-center justify-between gap-4 px-5 py-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200'>
      <h1 className='text-base font-semibold text-slate-800'>
        {transaction.description}
      </h1>

      {transaction.type === "Income" 
      ? <h1 className='text-base font-bold text-green-600'>+ ₹{transaction.amount}</h1>
      : <h1 className='text-base font-bold text-red-500'>- ₹{transaction.amount}</h1>
      }

      <button onClick={() => {
        del(transaction.id)
      }} className='px-4 py-2 bg-red-400 text-white text-sm font-semibold rounded-lg hover:bg-red-600 active:scale-95 transition-all duration-200'>
        Delete
      </button>
    </div>
  )
}

export default Transactions