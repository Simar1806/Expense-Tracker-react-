import React , {useState} from 'react'
import Expense_form from './Components/Expense_form'
import Balances from './Components/Balances'
import Transactions from './Components/Transactions'

const App = () => {
    const [expenses, setExpenses] = useState([
  {
    id: 1,
    amount: 50000,
    description: "Salary",
    type: "Income"
  },
  {
    id: 2,
    amount: 1200,
    description: "Groceries",
    type: "Expense"
  },
  {
    id: 3,
    amount: 500,
    description: "Petrol",
    type: "Expense"
  },
  {
    id: 4,
    amount: 2500,
    description: "Freelancing",
    type: "Income"
  },
  {
    id: 5,
    amount: 800,
    description: "Electricity Bill",
    type: "Expense"
  },
  {
    id: 6,
    amount: 300,
    description: "Internet Bill",
    type: "Expense"
  },
  {
    id: 7,
    amount: 1500,
    description: "Freelance Project",
    type: "Income"
  },
  {
    id: 8,
    amount: 700,
    description: "Restaurant",
    type: "Expense"
  },
  {
    id: 9,
    amount: 2000,
    description: "Pocket Money",
    type: "Income"
  },
  {
    id: 10,
    amount: 400,
    description: "Movie",
    type: "Expense"
  }
]) 
let deleteTransaction = (id) => {
  setExpenses(expenses.filter(elem => elem.id !== id))
}
  return (
    <div className='min-h-screen w-full bg-slate-100'>
      <h1 className='h-20 text-4xl font-bold tracking-wide w-full bg-slate-900 text-white px-6 flex items-center justify-center shadow-lg'>
        Expense Tracker
      </h1>

      <div className='max-w-6xl mx-auto px-6 py-8 flex flex-col gap-8'>
        <Balances expenses={expenses}/>
        <Expense_form setExpenses={setExpenses} expenses={expenses}/>
<h1 className='text-2xl font-bold text-slate-900 mb-4'>
  Transactions
</h1>

<div className='flex flex-col gap-3 h-full w-full'>
  {expenses.map((elem) => {
    return <Transactions transaction={elem} del = {deleteTransaction}/>
  })}
</div>
      </div>
    </div>
  )
}

export default App