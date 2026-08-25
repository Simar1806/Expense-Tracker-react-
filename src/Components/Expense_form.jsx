import React , {useState} from 'react'

const Expense_form = ({setExpenses , expenses}) => {
    const [form, setForm] = useState({
        id : Math.floor(Math.random() * 10000),
        amount : 0,
        description : "",
        type: "Income",
    })

    let handling = (e) => {
        let {name , value} = e.target

        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    let btnHandling = () => {
        setExpenses(prev => [...prev, form])
        setForm({})
    }
    
  return (
    <div className='w-full max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-200'>

      <h2 className='text-2xl font-bold text-slate-900 mb-6'>
        Add Transaction
      </h2>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

<input 
  required 
  onChange={handling} 
  name='amount' 
  type="number" 
  value={form.amount || ""}
  placeholder='Amount' 
  className='w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition' 
/>

<input 
  required 
  onChange={handling} 
  name='description' 
  type="text" 
  value={form.description || ""}
  placeholder='Description' 
  className='w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition' 
/>

        <select
          required
          onChange={handling}
          name="type"
          id="type"
          className='w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition cursor-pointer'
        >
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <button
          onClick={btnHandling}
          className='w-full bg-indigo-600 text-white p-3.5 rounded-xl font-semibold hover:bg-indigo-700 active:scale-[0.98] transition'
        >
          Add Transaction
        </button>

      </div>

    </div>
  )
}

export default Expense_form